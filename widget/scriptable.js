// 2027 Song's Yearly Plan · 오늘 To-do 위젯 (iPhone / iPad Scriptable용)
// 달력 사이트 Widget 메뉴에서 복사한 코드예요. 아래 KEY가 내 위젯 비밀 링크예요.
// 위젯을 누르면 달력 사이트가 열려요. 오른쪽 아래 시각은 위젯이 마지막으로 데이터를 받아온 시간이에요.

const KEY = '__KEY__';
const DOC = `https://firestore.googleapis.com/v1/projects/yearly-plan-aa95a/databases/(default)/documents/widgets/${KEY}`;
const SITE = 'https://nhd3794-cloud.github.io/2027yearly-plan/';

const DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const pad = n => String(n).padStart(2, '0');
const now = new Date();
const T = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

const INK = Color.dynamic(new Color('#1c1c1e'), new Color('#ececee'));
const SUB = Color.dynamic(new Color('#8b8b92'), new Color('#8e8e96'));
const BG = Color.dynamic(new Color('#ffffff'), new Color('#1c1c1e'));

async function load() {
  try {
    const req = new Request(DOC);
    req.timeoutInterval = 15;
    const doc = await req.loadJSON();
    if (doc.error) return { err: doc.error.status === 'NOT_FOUND' ? 'Widget link is off. Make a new one on the site.' : 'Could not load to-dos.' };
    const data = JSON.parse(doc.fields.json.stringValue);
    const f = (doc.fields.checks && doc.fields.checks.mapValue && doc.fields.checks.mapValue.fields) || {};
    const checks = {};
    for (const k in f) checks[k] = !!f[k].booleanValue;
    const items = ((data.days && data.days[T]) || []).map(t => {
      const ck = `c_${T.replace(/-/g, '')}_${t.id}`;
      return { text: t.text, rec: t.rec, done: ck in checks ? checks[ck] : t.done };
    });
    return { items };
  } catch (e) {
    return { err: 'Offline. Will try again later.' };
  }
}

function build(r) {
  const fam = config.widgetFamily || 'medium';
  const max = fam === 'small' ? 4 : fam === 'medium' ? 5 : 12;
  const w = new ListWidget();
  w.url = SITE;
  w.backgroundColor = BG;
  w.setPadding(14, 16, 12, 16);

  const title = w.addText(fam === 'small'
    ? `${DOW[now.getDay()].slice(0, 3)}, ${MON[now.getMonth()].slice(0, 3)} ${now.getDate()}`
    : `${DOW[now.getDay()]}, ${MON[now.getMonth()]} ${now.getDate()}`);
  title.font = Font.semiboldSystemFont(fam === 'small' ? 14 : 15);
  title.textColor = INK;
  title.lineLimit = 1;
  w.addSpacer(4);
  const lbl = w.addText('To-do list');
  lbl.font = Font.semiboldSystemFont(11);
  lbl.textColor = SUB;
  w.addSpacer(4);

  if (r.err) {
    const m = w.addText(r.err); m.font = Font.systemFont(12); m.textColor = SUB;
  } else if (!r.items.length) {
    const m = w.addText("Nothing on today's list."); m.font = Font.systemFont(12); m.textColor = SUB;
  } else {
    r.items.slice(0, max).forEach(t => {
      const row = w.addStack();
      row.centerAlignContent();
      const box = row.addText(t.done ? '☑︎' : '☐');
      box.font = Font.systemFont(13);
      box.textColor = t.done ? SUB : INK;
      row.addSpacer(6);
      const tx = row.addText(t.text + (t.rec ? ' ↻' : ''));
      tx.font = Font.systemFont(13);
      tx.textColor = t.done ? SUB : INK;
      tx.lineLimit = 1;
      w.addSpacer(3);
    });
    if (r.items.length > max) {
      const more = w.addText(`+${r.items.length - max} more`);
      more.font = Font.systemFont(11); more.textColor = SUB;
    }
  }

  w.addSpacer();
  const foot = w.addStack();
  foot.addSpacer();
  const up = foot.addText(`Updated ${pad(now.getHours())}:${pad(now.getMinutes())}`);
  up.font = Font.systemFont(10);
  up.textColor = SUB;

  // 15분 뒤 다시 받아오도록 요청 (실제 시점은 iOS가 정함)
  w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
  return w;
}

const widget = build(await load());
if (config.runsInWidget) Script.setWidget(widget);
else await widget.presentMedium();
Script.complete();
