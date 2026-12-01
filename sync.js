// Firebase 동기화
// firebase-config.js에 설정값이 있으면 Google 로그인 후 Firestore의 users/{uid} 문서 하나에 전체 데이터를 저장한다.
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
    const json = JSON.stringify(YC.getState());
    lastPushed = json;
    try {
      await F.setDoc(ref, { json, updatedAt: F.serverTimestamp() });
      if (!timer) YC.setSync('synced', auth.currentUser?.email);
    } catch (e) {
      YC.setSync('error', e.code || e.message);
    }
  }

  A.onAuthStateChanged(auth, user => {
    if (unsub) unsub();
    unsub = null; ref = null; ready = false;
    if (!user){ YC.setSync('signedout'); return; }
    ref = F.doc(db, 'users', user.uid);
    YC.setSync('loading', user.email);
    unsub = F.onSnapshot(ref, snap => {
      if (snap.metadata.hasPendingWrites) return;
      if (!snap.exists()){
        // 처음 로그인: 예시 데이터는 버리고 빈 달력으로 시작, 직접 쓰던 게 있으면 그대로 올림
        if (YC.getState().sample) YC.resetEmpty();
        ready = true;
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
    }, e => YC.setSync('error', e.code || e.message));
  });
}
