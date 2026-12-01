// Firebase 동기화
// firebase-config.js에 설정값이 있으면 Google 로그인 후 Firestore의 users/{uid} 문서 하나에 전체 데이터를 저장한다.
// 위젯 링크를 만들었으면 widgets/{비밀키} 문서에 앞으로 14일치 To-do만 따로 저장한다 (바탕화면 위젯이 읽음).
// 설정값이 없으면 아무것도 하지 않고, 달력은 이 기기(localStorage)에만 저장된다.
const cfg = window.FIREBASE_CONFIG;
const YC = window.YC;

if (YC && cfg && cfg.apiKey) start().catch(e => YC.setSync('error', String(e && e.message || e)));

async function start(){
  const base = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const [{ initializeApp }, A, F] = await Promise.all([
    import(base + 'firebase-app.js'),
    import(base + 'firebase-auth.js'),
    import(base + 'firebase-firestore.js')
  ]);
  const app = initializeApp(cfg);
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);

  let ref = null, unsub = null, timer = null, ready = false, lastPushed = '';
  let wKey = null, wUnsub = null;

  YC.signedIn = false;
  YC.onSignIn = () => A.signInWithPopup(auth, new A.GoogleAuthProvider())
    .catch(e => YC.setSync('error', e.code || e.message));
  YC.onSignOut = () => A.signOut(auth);

  // 저장할 때마다 0.7초 모아서 한 번에 올림 (무료 쓰기 횟수 아끼기)
  YC.onSave = () => {
    if (!ref || !ready) return;
    YC.setSync('saving');
    clearTimeout(timer);
    timer = setTimeout(push, 700);
  };

  async function push(){
    timer = null;
    try {
      // 위젯에서 체크해 둔 게 있으면 먼저 달력에 반영한 뒤 저장 (그래야 덮어써서 사라지지 않음)
      await pullWidgetChecks();
      const json = JSON.stringify(YC.getState());
      lastPushed = json;
      await F.setDoc(ref, { json, updatedAt: F.serverTimestamp() });
      await pushWidget();
      if (!timer) YC.setSync('synced', auth.currentUser?.email);
    } catch (e) {
      YC.setSync('error', e.code || e.message);
    }
  }

  async function pullWidgetChecks(){
    const key = YC.getState().widgetKey;
    if (!key) return;
    const snap = await F.getDoc(F.doc(db, 'widgets', key));
    const checks = snap.exists() ? (snap.data().checks || {}) : {};
    if (Object.keys(checks).length) YC.applyChecks(checks, true);
  }

  // 위젯 문서: 앞으로 14일치 To-do + 위젯에서 누른 체크(checks)는 비움
  async function pushWidget(){
    const key = YC.getState().widgetKey;
    watchWidget(key);
    if (!key || !auth.currentUser) return;
    await F.setDoc(F.doc(db, 'widgets', key), {
      uid: auth.currentUser.uid,
      json: JSON.stringify(YC.getWidgetData()),
      checks: {},
      updatedAt: F.serverTimestamp()
    });
  }

  // 위젯에서 체크하면 widgets/{key}.checks 에 기록됨 → 달력 데이터에 반영하고 다시 저장
  function watchWidget(key){
    if (key === wKey) return;
    if (wUnsub) wUnsub();
    wUnsub = null; wKey = key || null;
    if (!key) return;
    wUnsub = F.onSnapshot(F.doc(db, 'widgets', key), snap => {
      if (snap.metadata.hasPendingWrites || !snap.exists()) return;
      const checks = snap.data().checks || {};
      if (Object.keys(checks).length) YC.applyChecks(checks);
    }, () => {});
  }

  YC.deleteWidgetDoc = key => F.deleteDoc(F.doc(db, 'widgets', key)).catch(() => {});

  // 사진: users/{uid}/photos/{날짜} 문서에 하루 한 장씩 (줄인 JPEG를 글자로 바꿔 저장)
  const phRef = k => { const u = auth.currentUser; if (!u) throw new Error('signedout'); return F.doc(db, 'users', u.uid, 'photos', k); };
  YC.photoGet = async k => { const s = await F.getDoc(phRef(k)); return s.exists() ? s.data().img : null; };
  YC.photoSet = (k, img) => F.setDoc(phRef(k), { img, updatedAt: F.serverTimestamp() });
  YC.photoDel = k => F.deleteDoc(phRef(k));

  A.onAuthStateChanged(auth, user => {
    if (unsub) unsub();
    unsub = null; ref = null; ready = false;
    YC.signedIn = !!user;
    if (!user){ watchWidget(null); YC.setSync('signedout'); return; }
    ref = F.doc(db, 'users', user.uid);
    YC.setSync('loading', user.email);
    let first = true;
    unsub = F.onSnapshot(ref, snap => {
      if (snap.metadata.hasPendingWrites) return;
      if (!snap.exists()){
        // 처음 로그인: 예시 데이터는 버리고 빈 달력으로 시작, 직접 쓰던 게 있으면 그대로 올림
        if (YC.getState().sample) YC.resetEmpty();
        ready = true; first = false;
        push();
        return;
      }
      const json = snap.data().json || '';
      // 내가 방금 올린 것의 확인이거나, 아직 올리기 전 변경이 있으면 덮어쓰지 않음
      if (json && json !== lastPushed && !timer && json !== JSON.stringify(YC.getState())){
        try { YC.setState(JSON.parse(json)); } catch (e) { /* 깨진 데이터는 무시 */ }
      }
      lastPushed = json;
      ready = true;
      YC.setSync('synced', user.email);
      // 사이트를 열 때마다 위젯의 14일치를 오늘 기준으로 새로 채움
      if (first){ first = false; push(); }
    }, e => YC.setSync('error', e.code || e.message));
  });
}
