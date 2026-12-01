// 2027 Song's Yearly Plan · 오늘 To-do 위젯 (Übersicht용)
// 달력 사이트의 Widget 메뉴에서 받은 파일이에요. 아래 KEY가 내 위젯 비밀 링크예요.
// 위치를 바꾸려면 맨 아래 className의 top / left 값을 고치면 돼요.
import { run } from 'uebersicht';

const KEY = '__KEY__';
const DOC = `https://firestore.googleapis.com/v1/projects/yearly-plan-aa95a/databases/(default)/documents/widgets/${KEY}`;
const SITE = 'https://nhd3794-cloud.github.io/2027yearly-plan/';

export const command = `curl -s --max-time 10 '${DOC}'`;
export const refreshFrequency = 60 * 1000; // 1분마다 새로 읽기
export const initialState = { output: '', error: null, pending: {} };

export const updateState = (event, prev) => {
  if (event.type === 'TOGGLE') return { ...prev, pending: { ...prev.pending, [event.key]: event.value } };
  if (event.type === 'FETCHED') return { ...prev, output: event.output, error: null, pending: {} };
  if ('output' in event || 'error' in event) {
    return { ...prev, output: event.output || prev.output, error: event.error || null, pending: event.output ? {} : prev.pending };
  }
  return prev;
};

const pad = n => String(n).padStart(2, '0');
const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const checkKey = (date, id) => `c_${date.replace(/-/g, '')}_${id}`;

const parse = output => {
  if (!output) return { loading: true };
  try {
    const doc = JSON.parse(output);
    if (doc.error) return { err: doc.error.status === 'NOT_FOUND' ? 'This widget link is turned off. Make a new one on the site.' : 'Could not load to-dos.' };
    const data = JSON.parse(doc.fields.json.stringValue);
    const checks = {};
    const f = (doc.fields.checks && doc.fields.checks.mapValue && doc.fields.checks.mapValue.fields) || {};
    for (const k in f) checks[k] = !!f[k].booleanValue;
    return { data, checks };
  } catch (e) {
    return { err: 'Could not load to-dos.' };
  }
};

// 체크: 위젯 문서의 checks 칸에만 기록 → 달력 사이트가 열려 있거나 다음에 열릴 때 반영됨
const toggle = (dispatch, key, value) => {
  if (dispatch) dispatch({ type: 'TOGGLE', key, value });
  const body = JSON.stringify({ fields: { checks: { mapValue: { fields: { [key]: { booleanValue: value } } } } } });
  run(`curl -s --max-time 10 -X PATCH -H 'Content-Type: application/json' -d '${body}' '${DOC}?updateMask.fieldPaths=checks.${key}'`)
    .then(() => run(command))
    .then(out => { if (dispatch) dispatch({ type: 'FETCHED', output: out }); })
    .catch(() => {});
};

export const render = (state, dispatch) => {
  const { output, error, pending = {} } = state;
  const r = parse(output);
  const T = todayKey();
  const title = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const items = (r.data && r.data.days && r.data.days[T]) || [];
  let body;
  if (r.err) body = <p className="msg">{r.err}</p>;
  else if (r.loading) body = <p className="msg">{error ? 'Offline. Will try again in a minute.' : 'Loading…'}</p>;
  else if (!items.length) body = <p className="msg">Nothing on today's list.</p>;
  else body = (
    <ul>
      {items.map(t => {
        const k = checkKey(T, t.id);
        const done = k in pending ? pending[k] : k in r.checks ? r.checks[k] : t.done;
        return (
          <li key={t.id} className={done ? 'done' : ''} onClick={() => toggle(dispatch, k, !done)}>
            <span className="box">{done ? '✓' : ''}</span>
            <span className="txt">{t.text}{t.rec ? <span className="rep"> ↻</span> : null}</span>
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className="card">
      <div className="head">
        <b>{title}</b>
        <span className="open" onClick={() => run(`open '${SITE}'`)}>Open</span>
      </div>
      <div className="lbl">To-do list</div>
      {body}
    </div>
  );
};

export const className = `
  top: 40px;
  left: 40px;
  font-family: -apple-system, "Apple SD Gothic Neo", sans-serif;
  .card {
    width: 260px; padding: 14px 16px 12px; border-radius: 16px;
    background: rgba(255, 255, 255, 0.86); color: #1c1c1e;
    -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px);
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
  }
  .head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
  .head b { font-size: 15px; font-weight: 600; }
  .open { font-size: 11px; color: #2c63cc; cursor: pointer; }
  .lbl { font-size: 11px; font-weight: 600; color: #8b8b92; margin: 8px 0 4px; }
  ul { list-style: none; margin: 0; padding: 0; }
  li { display: flex; gap: 8px; align-items: flex-start; font-size: 13.5px; line-height: 1.35; padding: 4px 0; cursor: pointer; }
  .box { flex: none; width: 15px; height: 15px; margin-top: 1px; border: 1.5px solid #1c1c1e; border-radius: 4px;
         font-size: 11px; line-height: 13px; text-align: center; color: #fff; }
  li.done .box { background: #1c1c1e; }
  li.done .txt { color: #8b8b92; text-decoration: line-through; }
  .rep { color: #8b8b92; }
  .msg { font-size: 13px; color: #8b8b92; margin: 2px 0; }
  @media (prefers-color-scheme: dark) {
    .card { background: rgba(30, 30, 32, 0.82); color: #ececee; }
    .box { border-color: #ececee; color: #1c1c1e; }
    li.done .box { background: #ececee; }
    .open { color: #74a2ff; }
  }
`;
