// 어학 앱 공통 엔진 (바당톡 · 오름 일본어). course.js 가 window.COURSE 를 먼저 정의한다.
{
const CO = window.COURSE;
const I = {
 spk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 chk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>',
 talk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2l-3-2"/></svg>',
 foot:'<svg viewBox="0 0 24 24" fill="#f28c28"><ellipse cx="9" cy="14" rx="3.2" ry="5"/><ellipse cx="16" cy="9" rx="3" ry="4.6"/><circle cx="7" cy="6.5" r="1.3"/><circle cx="10.2" cy="5.6" r="1.2"/><circle cx="19" cy="17.5" r="1.2"/></svg>',
 step:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 20l4-8 4 3 4-9 2 3"/></svg>',
 mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 kana:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 7h11M12 4c-1 6-3 12-6 15M9 12c3-1 9 0 9 4 0 3-4 4-7 2"/></svg>'
};
const gyul = mood => `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M33 12c2-6 8-8 13-6-2 5-7 8-13 6z" fill="#3f9b5a"/><path d="M32 13v-4" stroke="#6b4a2b" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="37" r="23" fill="#f28c28"/><circle cx="24" cy="31" r="7" fill="#ffb066" opacity=".6"/><circle cx="25" cy="38" r="2.6" fill="#3a2410"/><circle cx="39" cy="38" r="2.6" fill="#3a2410"/><circle cx="20" cy="44" r="3.2" fill="#ff6f61" opacity=".45"/><circle cx="44" cy="44" r="3.2" fill="#ff6f61" opacity=".45"/>${mood==='happy'?'<path d="M27 45q5 5 10 0" stroke="#3a2410" stroke-width="2.4" fill="none" stroke-linecap="round"/>':'<path d="M28 45q4 2.5 8 0" stroke="#3a2410" stroke-width="2.2" fill="none" stroke-linecap="round"/>'}</svg>`;
const UL = u => u.label || (u.no + '코스');
const LVS = () => CO.levels || [];
const lvOf = u => u && u.level ? LVS().find(l => l.id === u.level) : null;
const stampSvg = (u, on) => `<svg viewBox="0 0 100 100"><g ${on?'':'opacity=".22"'}><circle cx="50" cy="50" r="44" fill="none" stroke="${on?CO.theme.stamp:'currentColor'}" stroke-width="4" stroke-dasharray="${on?'0':'6 5'}"/><circle cx="50" cy="50" r="36" fill="${on?'#f28c28':'none'}" stroke="${on?'#f28c28':'currentColor'}" stroke-width="2"/><text x="50" y="47" text-anchor="middle" font-family="Jua" font-size="20" fill="${on?'#fff':'currentColor'}">${UL(u)}</text><text x="50" y="66" text-anchor="middle" font-family="Noto Sans KR" font-size="11" font-weight="700" fill="${on?'#fff':'currentColor'}">${u.stamp||u.title}</text></g></svg>`;

// ---------- 날짜 ----------
const dayNo = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const TODAY = () => dayNo();

// ---------- 상태 ----------
const KEY = CO.id + '-v1';
const dflt = { tab:'home', done:[], stamps:[], basket:[], know:{}, days:{}, wk:{}, freeze:1, frozen:{}, miles:[], star:{}, placed:'', bonus:0,
 set:{ goal:5, sound:true, rate:0.9, furi:true, read:true, play:true, alarm:'08:30' } };
let S;
const load = raw => { const o = JSON.parse(raw || '{}'); const s = Object.assign(JSON.parse(JSON.stringify(dflt)), o); s.set = Object.assign({}, dflt.set, o.set); return s; };
try { S = load(localStorage.getItem(KEY)); } catch (e) { S = load('{}'); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
window.claude?.hot?.snapshot?.(() => S);

let L = null, P = null;
const OPENU = new Set();
const $ = id => document.getElementById(id);
const view = $('view'), tabs = $('tabs');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain = s => String(s).replace(/\[([^|\]]+)\|[^\]]+\]/g, '$1');
const rb = s => S.set.furi ? esc(s).replace(/\[([^|\]]+)\|([^\]]+)\]/g, '<ruby>$1<rt>$2</rt></ruby>') : esc(plain(s));
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
let KS = null; const kSnd = t => { if (!KS) { KS = {}; CO.units.forEach(u => (u.lessons || []).forEach(l => { if (l.kind === 'kana') l.items.forEach(x => { KS[x.t] = x.k; }); })); } return KS[t]; };
const pickOthers = (pool, not, n) => shuffle([...new Set(pool.filter(x => x !== not && !(kSnd(not) && kSnd(x) === kSnd(not))))]).slice(0, n);
let tt; const toast = m => { const t = $('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2800); };

// 모든 문장·글자
const ITEMS = {};
CO.units.forEach(u => (u.lessons || []).forEach((l, li) => l.items.forEach(it => { ITEMS[it.id] = Object.assign({ u: u.no, li, kind: l.kind || 'sent' }, it); })));

// ---------- 소리 ----------
const bridge = window.AndroidBridge;
let warned = false;
function say(text, slow, lang) {
 if (!S.set.sound || !text) return;
 lang = lang || CO.tts;
 const rate = (slow ? 0.6 : 1) * S.set.rate, t = plain(text);
 if (bridge?.speak) { try { if (bridge.speak(t, lang, rate)) return; } catch (e) {} }
 const ss = window.speechSynthesis;
 if (!ss) { if (!warned) { toast('이 브라우저에선 소리가 안 나와요. 앱(APK)에서는 폰 음성으로 읽어 줘요.'); warned = true; } return; }
 try {
  ss.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = lang; u.rate = rate;
  const v = ss.getVoices().find(v => v.lang.replace('_', '-').startsWith(lang.slice(0, 2)));
  if (v) u.voice = v; else if (!warned && ss.getVoices().length) { toast('이 기기에 ' + CO.langName + ' 음성이 없어 소리가 안 날 수 있어요.'); warned = true; }
  ss.speak(u);
 } catch (e) {}
}
let ac;
function chime(ok) {
 if (!S.set.sound) return;
 try { navigator.vibrate?.(ok ? 30 : [40, 40, 40]); } catch (e) {}
 try {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime;
  (ok ? [660, 880] : [330, 262]).forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f;
   g.gain.setValueAtTime(0, t + i * .11); g.gain.linearRampToValueAtTime(.12, t + i * .11 + .02); g.gain.exponentialRampToValueAtTime(.001, t + i * .11 + .3);
   o.connect(g).connect(ac.destination); o.start(t + i * .11); o.stop(t + i * .11 + .32); });
 } catch (e) {}
}
// 말하기: 앱 다리 → 브라우저 음성 인식 → 스스로 확인
function listen(onText, onFail) {
 if (bridge?.listen) { window.onSpeechResult = onText; window.onSpeechError = onFail; try { bridge.listen(CO.tts); } catch (e) { onFail(); } return; }
 const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
 if (!SR) return onFail();
 try { const r = new SR(); r.lang = CO.tts; r.onresult = e => onText(e.results[0][0].transcript); r.onerror = () => onFail(); r.start(); } catch (e) { onFail(); }
}

// ---------- 기록 계산 ----------
const stepsOn = d => S.days[d] || 0;
const active = d => stepsOn(d) > 0 || !!S.frozen[d];
function streak() { let d = TODAY(), n = 0; if (!active(d)) d--; while (active(d)) { n++; d--; } return n; }
const goalSteps = () => S.set.goal * 20;
function dueItems() { const t = TODAY(); return Object.keys(S.know).filter(id => ITEMS[id] && S.know[id].due <= t); }
function addSteps(n) { const d = TODAY(); S.days[d] = stepsOn(d) + n; try { bridge?.studied?.(); } catch (e) {} }
function learn(id, ok, inReview) {
 const k = S.know[id] || { ivl: 0, due: 0, reps: 0 };
 if (ok) { k.ivl = k.ivl ? Math.max(1, Math.round(k.ivl * 2.5)) : 1; k.reps++; S.basket = S.basket.filter(x => x !== id); }
 else { k.ivl = 1; if (!S.basket.includes(id)) S.basket.push(id); }
 k.due = TODAY() + (ok ? k.ivl : (inReview ? 1 : 0));
 S.know[id] = k;
}

// ---------- 지도 ----------
const XS = [50, 72, 46, 24, 50, 70];
const unitOpen = u => (u.lessons || []).length > 0;
const lessonOpen = (u, i) => i === 0 || S.done.includes(u.no + '-' + (i - 1));
function nextLesson() {
 for (const u of CO.units) { if (!unitOpen(u)) continue; for (let i = 0; i < u.lessons.length; i++) if (!S.done.includes(u.no + '-' + i)) return { u, i }; }
 return null;
}
function home() {
 const due = dueItems().length, nl = nextLesson(), today = stepsOn(TODAY()), pct = Math.min(1, today / goalSteps());
 let h = `<div class="top"><div class="apptitle">${CO.logo}${esc(CO.name)}</div><div style="display:flex;gap:6px">@@LVCHIP@@<div class="chip" title="연속 걷기">${I.foot}${streak()}일</div><div class="chip" title="오늘 걸음" style="color:var(--main)">${I.step}${today}</div></div></div>
 <section class="today"><div><h2>오늘의 걸음</h2><p>${due ? `복습 ${due}개` : '복습할 문장 없음'}${nl ? ` · 다음: ${esc(nl.u.lessons[nl.i].title)}` : ' · 모든 레슨 완료'}</p>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${due ? `<button class="go" id="goRev">복습 ${due}개</button>` : ''}${nl ? `<button class="go" id="goNext" style="${due ? 'background:#ffffff22' : ''}">${due ? '새 레슨' : '바로 시작'}</button>` : ''}</div></div>
 <svg class="ring" viewBox="0 0 36 36" role="img" aria-label="오늘 목표 ${Math.round(pct * 100)}%"><circle cx="18" cy="18" r="15" fill="none" stroke="#ffffff33" stroke-width="5"/><circle cx="18" cy="18" r="15" fill="none" stroke="#f28c28" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(pct * 94.2).toFixed(1)} 94.2" transform="rotate(-90 18 18)"/><text x="18" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${Math.round(pct * 100)}%</text></svg></section>`;
 if (!S.done.length && !S.placed) h += `<section class="box" style="margin:14px 16px 0"><h3>처음이세요?</h3><p style="margin:0 0 10px;color:var(--mute);font-size:14px">20문제쯤 풀면 이미 아는 코스는 건너뛰고 알맞은 곳부터 시작해요. 3분이면 끝나요.</p><div class="row2"><button class="cta" id="goPlace" style="flex:1">레벨 테스트</button><button class="ghost" id="noPlace" style="flex:1;margin:0">처음부터 걷기</button></div></section>`;
 let gyulPlaced = false, prevG = '';
 const unitDone = u => u.lessons.every((_, i) => S.done.includes(u.no + '-' + i)) && S.done.includes(u.no + '-quiz');
 const curU = (CO.units.find(u => unitOpen(u) && !unitDone(u)) || {}).no;
 { const cu = CO.units.find(u => u.no === curU) || CO.units[CO.units.length - 1], lv = lvOf(cu); h = h.replace('@@LVCHIP@@', lv ? `<div class="chip" title="지금 수준" style="color:var(--tang)">${esc(lv.id)}</div>` : ''); }
 CO.units.forEach(u => {
  const open = unitOpen(u);
  if (u.group && u.group !== prevG) { prevG = u.group; h += `<div class="grp">${esc(u.group)}</div>`; }
  const isCur = u.no === curU, exp = open && (isCur || OPENU.has(u.no));
  const nDone = open ? u.lessons.filter((_, i) => S.done.includes(u.no + '-' + i)).length : 0;
  const stat = !open ? ' · 준비 중' : unitDone(u) ? ' · <span class="ok">완료</span>' : isCur ? '' : ` · 레슨 ${nDone}/${u.lessons.length}`;
  h += `<div class="unit ${open ? 'tap' : 'lock'} ${isCur ? 'cur' : ''}" ${open && !isCur ? `data-u="${u.no}" role="button" tabindex="0" aria-expanded="${exp}"` : ''}><span class="no">${UL(u)}</span><div><h3>${esc(u.title)}${u.level ? ` <span class="lvb">${esc(u.level)}</span>` : ''}</h3><p>${esc(u.sub)}${stat}</p></div>${open && !isCur ? '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>' : ''}</div>`;
  if (!exp) return;
  const st = u.lessons.map((l, i) => ({ t: l.title, id: u.no + '-' + i, i, play: false, kana: l.kind === 'kana' }));
  if (u.story) st.push({ t: u.story.title, id: u.no + '-story', story: true });
  st.push({ t: '확인 퀴즈', id: u.no + '-quiz', quiz: true });
  if (u.play && S.set.play) st.push({ t: u.play.title, id: u.no + '-play', play: true });
  const H = st.length * 104 + 20, pts = st.map((x, k) => [XS[k % XS.length], k * 104 + 62]);
  const path = pts.map((p, k) => k ? `Q ${(pts[k - 1][0] + p[0]) / 2 + (k % 2 ? 14 : -14)} ${(pts[k - 1][1] + p[1]) / 2} ${p[0]} ${p[1]}` : `M ${p[0]} ${p[1]}`).join(' ');
  h += `<div class="map" style="height:${H}px"><svg class="road" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" fill="none" stroke="var(--line)" stroke-width="10" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path d="${path}" fill="none" stroke="var(--road)" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
  let cur = null;
  st.forEach((x, k) => {
   const allLessons = u.lessons.every((_, i) => S.done.includes(u.no + '-' + i));
   const isDone = S.done.includes(x.id), isOpen = x.play || (x.quiz || x.story ? allLessons : lessonOpen(u, x.i));
   const isNow = !x.play && isOpen && !isDone && !cur;
   if (isNow) cur = pts[k];
   const cls = 'st' + (x.play ? ' play' : '') + (isDone ? ' done' : '') + (isNow ? ' now' : '') + (x.play && !isDone ? ' open' : '');
   const icon = isDone ? I.chk : x.play ? I.talk : x.story ? (isOpen ? I.talk : I.lock) : x.quiz ? (isOpen ? I.star : I.lock) : isNow ? (x.kana ? I.kana : I.star) : isOpen ? I.star : I.lock;
   h += `<div class="${cls}" style="left:${pts[k][0]}%;top:${pts[k][1]}px"><button class="dot" data-id="${x.id}" aria-label="${esc(x.t)}${isDone ? ' 완료' : isOpen ? '' : ' 잠김'}">${icon}</button><span>${esc(x.t)}</span>${x.play ? '<em>상황극</em>' : x.quiz ? '<em>스탬프</em>' : x.story ? '<em>이야기</em>' : ''}</div>`;
  });
  if (cur && !gyulPlaced) { gyulPlaced = true; h += `<div class="gyul" style="left:calc(${cur[0]}% + ${cur[0] > 50 ? -70 : 70}px);top:${cur[1] - 6}px">${gyul()}</div>`; }
  h += '</div>';
 });
 h += `<p class="note">${esc(CO.footNote)}</p>`;
 view.innerHTML = h;
 $('goRev') && ($('goRev').onclick = startReview);
 view.querySelectorAll('[data-u]').forEach(b => { const tog = () => { const n = +b.dataset.u; if (OPENU.has(n)) OPENU.delete(n); else OPENU.add(n); const y = view.scrollTop; home(); view.scrollTop = y; }; b.onclick = tog; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } }; });
 $('goPlace') && ($('goPlace').onclick = startPlacement);
 $('noPlace') && ($('noPlace').onclick = () => { S.placed = 'skip'; save(); home(); });
 $('goNext') && ($('goNext').onclick = () => startLesson(nl.u, nl.i));
 view.querySelectorAll('.dot').forEach(b => b.onclick = () => {
  const [no, rest] = b.dataset.id.split('-'); const u = CO.units.find(x => String(x.no) === no);
  if (rest === 'play') return startPlay(u);
  if (rest === 'story') { if (!u.lessons.every((_, i) => S.done.includes(u.no + '-' + i))) return toast('이 코스 레슨을 다 걸으면 열려요.'); return startStory(u); }
  if (rest === 'quiz') { if (!u.lessons.every((_, i) => S.done.includes(u.no + '-' + i))) return toast('이 코스 레슨을 다 걸으면 열려요.'); return startQuiz(u); }
  const i = +rest; if (!lessonOpen(u, i)) return toast('앞 정류장을 먼저 걸으면 열려요.');
  startLesson(u, i);
 });
}

// ---------- 문제 만들기 ----------
function buildLesson(u, i) {
 const les = u.lessons[i], it = les.items;
 if (les.kind === 'kana') {
  const pool = it.map(x => x.k), kp = it.map(x => x.t);
  const mean = x => ({ y: 'mean', id: x.id, o: [x.k, ...pickOthers(pool, x.k, 3)] });
  const lis = x => ({ y: 'listen', id: x.id, o: [x.t, ...pickOthers(kp, x.t, 2)] });
  return [mean(it[0]), mean(it[1]), lis(it[0]), mean(it[2]), lis(it[1]), mean(it[3]), { y: 'match', pairs: it.map(x => [x.t, x.k]) }, mean(it[4]), lis(it[3]), lis(it[4])];
 }
 const allK = u.lessons.flatMap(l => l.items.map(x => x.k)), lesT = it.map(x => x.t);
 const mean = x => ({ y: 'mean', id: x.id, o: [x.k, ...pickOthers(allK, x.k, 3)] });
 const lis = x => ({ y: 'listen', id: x.id, o: [x.t, ...(x.alt ? [x.alt] : []), ...pickOthers(lesT, x.t, x.alt ? 1 : 2)] });
 const ord = x => ({ y: 'order', id: x.id }), bl = x => ({ y: 'blank', id: x.id });
 const sh = x => ({ y: 'shadow', id: x.id }), rc = x => ({ y: 'recall', id: x.id });
 const subs = (les.pattern && les.pattern.subs) || [];
 const sb = k => subs[k] ? [{ y: 'sub', sub: subs[k] }] : [];
 const G = les.grammar, gq = k => G && G.q && G.q[k] ? [{ y: 'gq', g: k }] : [];
 return [ ...(les.dialog ? [{ y: 'dialog' }] : []), ...(les.pattern ? [{ y: 'tip' }] : []), ...(G ? [{ y: 'gram' }] : []),
  sh(it[0]), sh(it[1]), rc(it[0]), ...sb(0), ...gq(0), lis(it[3]), ord(it[1]), sh(it[2]), rc(it[1]), ...sb(1), ...gq(1), bl(it[4]), ...(CO.join === '' ? [{ y: 'dict', id: it[2].id }] : []),
  CO.typing ? { y: 'dict', id: it[5].id } : ord(it[5]), rc(it[2]), ...gq(2), { y: 'write', id: it[CO.typing ? 0 : 3].id }, { y: 'match', pairs: les.words } ];
}
function buildReview() { return reviewQs(shuffle(dueItems()).slice(0, 10)); }
function reviewQs(ids) {
 return ids.map((id, k) => { const x = ITEMS[id], u = CO.units.find(v => v.no === x.u);
  if (x.kind === 'kana') { const pool = u.lessons.flatMap(l => l.items.map(y => y.k)); return k % 2 ? { y: 'mean', id, o: [x.k, ...pickOthers(pool, x.k, 3)] } : { y: 'listen', id, o: [x.t, ...pickOthers(u.lessons.flatMap(l => l.items.map(y => y.t)), x.t, 2)] }; }
  const allK = u.lessons.flatMap(l => l.items.map(y => y.k)), allT = u.lessons.flatMap(l => l.items.map(y => y.t));
  return [{ y: 'recall', id }, { y: 'listen', id, o: [x.t, ...pickOthers(allT, x.t, 2)] }, CO.typing ? { y: 'dict', id } : { y: 'order', id }, { y: 'recall', id }, { y: 'mean', id, o: [x.k, ...pickOthers(allK, x.k, 3)] }][k % 5]; });
}
function buildQuiz(u) {
 const items = shuffle(u.lessons.flatMap(l => l.items)).slice(0, 10);
 if (u.lessons[0].kind === 'kana') { const ks = u.lessons.flatMap(l => l.items); return items.map((x, k) => k % 2 ? { y: 'mean', id: x.id, o: [x.k, ...pickOthers(ks.map(y => y.k), x.k, 3)] } : { y: 'listen', id: x.id, o: [x.t, ...pickOthers(ks.map(y => y.t), x.t, 2)] }); }
 const allT = u.lessons.flatMap(l => l.items.map(y => y.t));
 return items.map((x, k) => [{ y: 'recall', id: x.id }, { y: 'listen', id: x.id, o: [x.t, ...pickOthers(allT, x.t, 2)] }, { y: 'order', id: x.id }, { y: 'blank', id: x.id }, CO.typing ? { y: 'dict', id: x.id } : { y: 'recall', id: x.id }][k % 5]);
}
function startQuiz(u) { L = { mode: 'quiz', u, title: UL(u) + ' 확인 퀴즈', qs: buildQuiz(u), k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set(), noRetry: true }; S.tab = 'lesson'; renderQ(); }
function startLesson(u, i) { L = { mode: 'lesson', u, i, title: u.lessons[i].title, qs: buildLesson(u, i), k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set() }; S.tab = 'lesson'; renderQ(); }
function startReview() { const qs = buildReview(); if (!qs.length) return toast('오늘 복습할 문장이 없어요.'); L = { mode: 'review', title: '복습', qs, k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set() }; S.tab = 'lesson'; renderQ(); }

// ---------- 레슨 화면 ----------
const KIND = { mean: '뜻 고르기', listen: '듣고 고르기', order: '단어 배열', blank: '빈칸 채우기', match: '짝 맞추기', speak: '따라 말하기' };
function renderQ() {
 const q = L.qs[L.k];
 if (STEP_NAME[q.y]) return renderStep(q);
 const s = q.id ? ITEMS[q.id] : null, cl = CO.cls;
 const kanaQ = s && s.kind === 'kana';
 L.sel = null; L.answered = false;
 const p = L.k / L.qs.length * 100;
 let b = `<div class="lhead"><button class="x" id="quit" aria-label="그만하기">${I.x}</button><div class="prog" role="progressbar" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div></div><section class="q"><div class="kind">${q.retry ? '오답 바구니에서 한 번 더 · ' : ''}${kanaQ ? (q.y === 'mean' ? (s.k.length > 3 ? '뜻과 읽기 고르기' : '글자 소리 고르기') : (s.t.length > 2 ? '듣고 단어 고르기' : '듣고 글자 고르기')) : KIND[q.y]}</div>`;
 const readLine = s && s.r && S.set.read ? `<p class="read">${esc(s.r)}</p>` : '';
 if (q.y === 'mean') {
  b += `<div class="big ${cl}" ${kanaQ ? 'style="font-size:64px;justify-content:center;align-items:center"' : ''}><button class="spk" id="say" aria-label="듣기">${I.spk}</button><span>${rb(s.t)}</span></div>${kanaQ ? '' : readLine}<div class="opts" ${kanaQ ? 'style="grid-template-columns:1fr 1fr"' : ''}>${shuffle(q.o).map(o => `<button class="opt" ${kanaQ ? 'style="text-align:center;font-size:22px"' : ''} data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
 } else if (q.y === 'listen') {
  b += `<p style="margin:0;color:var(--mute)">${kanaQ ? '들리는 글자를 골라 보세요' : '들리는 문장을 골라 보세요'}</p><div class="listen"><button id="say" aria-label="듣기">${I.spk}</button><button class="slow" id="slow">천천히</button></div><div class="opts ${cl}" ${kanaQ ? 'style="grid-template-columns:repeat(3,1fr)"' : ''}>${shuffle(q.o).map(o => `<button class="opt" ${kanaQ ? 'style="text-align:center;font-size:30px"' : ''} data-v="${esc(o)}">${rb(o)}</button>`).join('')}</div>`;
 } else if (q.y === 'order') {
  L.pick = []; L.tiles = shuffle(s.tiles.concat(s.x ? [s.x] : []));
  b += `<p style="margin:0 0 4px;color:var(--mute)">이 뜻이 되게 단어를 놓아 보세요</p><div class="big">${esc(s.k)}</div><div class="ans ${cl}" id="ans"></div><div class="bank ${cl}" id="bank">${L.tiles.map((t, i) => `<button class="tile" data-i="${i}">${rb(t)}</button>`).join('')}</div>`;
 } else if (q.y === 'blank') {
  b += `<p style="margin:0 0 6px;color:var(--mute)">${esc(s.k)}</p><div class="big ${cl}"><span>${rb(s.b.pre)} <span class="blank" id="bl">?</span> ${rb(s.b.post)}</span></div><div class="opts ${cl}" style="grid-template-columns:repeat(3,1fr)">${shuffle([s.b.a, ...s.b.o]).map(o => `<button class="opt" style="text-align:center" data-v="${esc(o)}">${rb(o)}</button>`).join('')}</div>`;
 } else if (q.y === 'match') {
  L.m = { l: null, r: null, left: q.pairs.length };
  b += `<p style="margin:0;color:var(--mute)">같은 뜻끼리 눌러 짝을 지어 보세요</p><div class="match"><div class="opts ${cl}" style="margin:0">${shuffle(q.pairs).map(p => `<button class="opt" data-l="${esc(p[0])}" data-k="${esc(p[1])}">${rb(p[0])}</button>`).join('')}</div><div class="opts" style="margin:0">${shuffle(q.pairs.map(p => p[1])).map(k => `<button class="opt" data-r="${esc(k)}">${esc(k)}</button>`).join('')}</div></div>`;
 } else if (q.y === 'speak') {
  b += `<div class="big ${cl}"><button class="spk" id="say" aria-label="듣기">${I.spk}</button><span>${rb(s.t)}</span></div>${readLine}<p class="read">${esc(s.k)}</p><button class="mic" id="mic" aria-label="말하기">${I.mic}</button><p class="mnote" id="mnote">마이크를 누르고 문장을 따라 말해 보세요</p>`;
 }
 b += `</section><div class="foot" id="foot">${q.y === 'match' ? '<p style="justify-content:center;color:var(--mute)">짝을 다 맞추면 넘어가요</p>' : '<button class="cta" id="check" disabled>확인</button>'}${q.y === 'speak' ? '<button class="ghost" id="skip">지금은 말하기 어려워요</button>' : ''}</div>`;
 view.innerHTML = b; tabs.hidden = true; view.classList.add('lesson'); view.scrollTop = 0;
 $('quit').onclick = () => { if (L.total) { addSteps(L.right * 10); save(); } L = null; S.tab = 'home'; render(); toast('오늘 걸은 만큼은 기록돼요.'); };
 if ($('say')) $('say').onclick = () => say(s.t);
 if ($('slow')) $('slow').onclick = () => say(s.t, true);
 if (q.y === 'listen' || (q.y === 'mean' && kanaQ)) setTimeout(() => say(s.t), 250);
 const chk = $('check');
 const choose = btn => { if (L.answered) return; view.querySelectorAll('.opt').forEach(o => o.setAttribute('aria-pressed', o === btn)); L.sel = btn.dataset.v; chk.disabled = false; if (q.y === 'blank') $('bl').innerHTML = rb(L.sel); if (q.y === 'listen') say(L.sel); };
 if (['mean', 'listen', 'blank'].includes(q.y)) view.querySelectorAll('.opt').forEach(o => o.onclick = () => choose(o));
 if (q.y === 'order') {
  const draw = () => {
   $('ans').innerHTML = L.pick.map((ti, k) => `<button class="tile" data-k="${k}">${rb(L.tiles[ti])}</button>`).join('');
   $('bank').querySelectorAll('.tile').forEach(t => t.classList.toggle('used', L.pick.includes(+t.dataset.i)));
   $('ans').querySelectorAll('.tile').forEach(t => t.onclick = () => { if (L.answered) return; L.pick.splice(+t.dataset.k, 1); draw(); });
   chk.disabled = !L.pick.length;
  };
  $('bank').querySelectorAll('.tile').forEach(t => t.onclick = () => { if (L.answered || L.pick.includes(+t.dataset.i)) return; L.pick.push(+t.dataset.i); say(L.tiles[+t.dataset.i]); draw(); });
 }
 if (q.y === 'match') {
  const tryPair = () => { const { l, r } = L.m; if (!l || !r) return;
   if (l.dataset.k === r.dataset.r) { [l, r].forEach(x => { x.classList.add('ok'); setTimeout(() => x.classList.add('gone'), 250); }); chime(true); L.m.left--;
    if (!L.m.left) { L.total++; L.right++; setTimeout(() => feedback(true, q, null), 400); } }
   else { [l, r].forEach(x => { x.classList.add('no'); setTimeout(() => x.classList.remove('no'), 400); }); chime(false); }
   [l, r].forEach(x => x.setAttribute('aria-pressed', false)); L.m.l = L.m.r = null; };
  view.querySelectorAll('[data-l]').forEach(o => o.onclick = () => { view.querySelectorAll('[data-l]').forEach(x => x.setAttribute('aria-pressed', x === o)); L.m.l = o; say(o.dataset.l); tryPair(); });
  view.querySelectorAll('[data-r]').forEach(o => o.onclick = () => { view.querySelectorAll('[data-r]').forEach(x => x.setAttribute('aria-pressed', x === o)); L.m.r = o; tryPair(); });
 }
 if (q.y === 'speak') {
  $('mic').onclick = () => {
   $('mnote').textContent = '듣고 있어요…';
   listen(heard => {
    const norm = x => plain(x).toLowerCase().replace(/[\s.,!?'’。、？！「」]/g, '');
    const a = norm(heard), t = norm(s.t);
    const ok = a === t || (a.length >= t.length * .8 && (t.includes(a) || a.includes(t)));
    $('mnote').textContent = '들은 말: ' + heard + (ok ? '' : ' · 한 번 더 해 볼까요?'); L.sel = ok ? 'self' : 'miss'; chk.disabled = false;
   }, () => { $('mnote').textContent = '이 브라우저에선 음성 인식을 쓸 수 없어요. 소리 내어 말해 보고 확인을 누르세요. 앱(APK)에서는 폰 음성 인식으로 확인해요.'; L.sel = 'self'; chk.disabled = false; });
  };
  $('skip').onclick = () => next();
 }
 if (chk) chk.onclick = () => check(q, s);
}
function answerText(q, s) { if (!s) return ''; if (q.y === 'blank') return plain(s.t); return plain(s.t); }
function check(q, s) {
 if (L.answered) return next();
 let ok = false;
 if (q.y === 'mean') ok = L.sel === s.k;
 if (q.y === 'listen') ok = L.sel === s.t;
 if (q.y === 'blank') ok = L.sel === s.b.a;
 if (q.y === 'order') ok = L.pick.map(i => plain(L.tiles[i])).join(CO.join) === s.tiles.map(plain).join(CO.join);
 if (q.y === 'speak') ok = L.sel === 'self';
 const right = q.y === 'mean' ? s.k : q.y === 'listen' ? s.t : q.y === 'blank' ? s.b.a : null;
 if (right !== null) view.querySelectorAll('.opt').forEach(o => { if (o.dataset.v === right) o.classList.add('ok'); else if (o.getAttribute('aria-pressed') === 'true') o.classList.add('no'); });
 L.total++; if (ok) L.right++;
 if (!ok) { L.miss.add(q.id); if (!q.retry && !L.noRetry) L.qs.push(Object.assign({}, q, { retry: true })); }
 if (L.mode === 'review' && !q.retry) learn(q.id, ok, true);
 feedback(ok, q, s);
}
const PRAISE = ['맞았어요!', '좋아요, 한 걸음!', '정확해요!', '술술 풀리네요'];
function feedback(ok, q, s) {
 L.answered = true; chime(ok);
 if (L.mode !== 'place') { S.wi = S.wi || {}; S.wg = S.wg || {};
  const gk = q.y === 'gq' ? (q.lk || (L.u && L.i != null ? L.u.no + '-' + L.i : null)) : null;
  if (gk) S.wg[gk] = Math.max(0, (S.wg[gk] || 0) + (ok ? -0.5 : 1));
  else if (q.id && ITEMS[q.id] && ITEMS[q.id].kind !== 'kana') S.wi[q.id] = Math.max(0, (S.wi[q.id] || 0) + (ok ? -0.5 : 1)); }
 const f = $('foot'); f.className = 'foot ' + (ok ? 'ok' : 'no');
 const ct = answerText(q, s);
 f.innerHTML = `<h3>${ok ? PRAISE[L.k % PRAISE.length] : L.mode === 'place' ? '괜찮아요, 실력을 보는 중이에요' : '괜찮아요, 바구니에 담아 둘게요'}</h3>${ct ? `<p class="${CO.cls}"><button class="spk" id="fsay" style="width:36px;height:36px" aria-label="듣기">${I.spk}</button><span>${ok ? '' : '정답: '}${esc(ct)}</span></p>` : ''}<button class="cta" id="next">계속</button>`;
 if ($('fsay')) $('fsay').onclick = () => say(ct);
 if (ct) say(ct);
 $('next').onclick = next;
}
function next() { L.k++; if (L.k >= L.qs.length) return endLesson(); renderQ(); }
function endLesson() {
 const secs = Math.round((Date.now() - L.t0) / 1000), gain = L.right * 10;
 addSteps(gain);
 let newStamp = null, items = [];
 if (L.mode === 'lesson') {
  const id = L.u.no + '-' + L.i; if (!S.done.includes(id)) S.done.push(id);
  items = L.u.lessons[L.i].items;
  items.forEach(x => { if (!S.know[x.id] || L.miss.has(x.id)) learn(x.id, !L.miss.has(x.id), false); });
 } else if (L.mode === 'quiz') {
  items = [...new Set(L.qs.map(q => q.id))].map(id => ITEMS[id]);
  items.forEach(x => learn(x.id, !L.miss.has(x.id), true));
  if (L.right / L.total >= 0.7) { if (!S.done.includes(L.u.no + '-quiz')) S.done.push(L.u.no + '-quiz'); if (!S.stamps.includes(L.u.no)) { S.stamps.push(L.u.no); newStamp = L.u; } }
 } else items = [...new Set(L.qs.filter(q => q.id).map(q => q.id))].map(id => ITEMS[id]);
 let placeMsg = '', examMsg = '';
 if (L.mode === 'exam') { const pc = Math.round(L.right / Math.max(1, L.total) * 100); S.exam = S.exam || {}; S.exam[L.g] = Math.max(S.exam[L.g] || 0, pc); examMsg = `${pc}점이에요. ` + (pc >= 70 ? `'${L.g}' 단계를 잘 익혔어요. 틀린 문장은 복습에 다시 나와요.` : `70점부터 통과예요. 약점 보기에서 틀린 문법을 다시 보고 도전해 보세요.`); }
 if (L.mode === 'long' || L.mode === 'speak' || L.mode === 'weakg') items = [];
 if (L.mode === 'story') { const sid = L.u.no + '-story'; if (!S.done.includes(sid)) S.done.push(sid); items = []; }
 if (L.mode === 'place') { placeMsg = placeResult(); items = []; }
 if (L.mode === 'bonus' && L.right === L.total && L.total) { S.bonus = (S.bonus || 0) + 1; addSteps(50); }
 const mile = checkMilestone();
 save();
 const perfect = L.right === L.total && L.total > 0;
 const canBonus = L.mode === 'lesson' && perfect;
 view.innerHTML = `<section class="end"><div class="pop" style="width:${newStamp ? 140 : 120}px;margin:0 auto">${newStamp ? stampSvg(newStamp, true) : gyul('happy')}</div><h2>${newStamp ? UL(newStamp) + ' 스탬프!' : L.mode === 'exam' ? (L.right / Math.max(1, L.total) >= 0.7 ? '단계 시험 통과!' : '조금만 더!') : L.mode === 'long' ? '긴 듣기 끝' : L.mode === 'speak' ? '말하기 과제 끝' : L.mode === 'place' ? '레벨 테스트 끝' : L.mode === 'bonus' ? (perfect ? '보너스 별 획득!' : '보너스 도전 끝') : L.mode === 'review' ? '복습 끝' : L.mode === 'quiz' ? (L.right / L.total >= 0.7 ? '퀴즈 통과' : '조금만 더!') : esc(L.title) + ' 도착'}</h2><p style="margin:0;color:var(--mute)">${L.mode === 'exam' ? esc(examMsg) : L.mode === 'long' ? '한 번 더 들으면 더 잘 들려요. 대본 보기로 놓친 부분을 확인해 보세요.' : L.mode === 'weakg' ? '문법 노트의 예문을 소리 내어 두세 번 말해 보세요.' : L.mode === 'speak' ? '모범 답안을 소리 내어 두세 번 따라 해 보세요. 대답이 점점 길어지면 실력이 늘고 있는 거예요.' : L.mode === 'place' ? esc(placeMsg) : L.mode === 'bonus' ? (perfect ? '어려운 문제까지 다 맞혔어요. 50걸음을 더 드려요.' : '어려운 문제였어요. 틀린 문장은 복습에 다시 나와요.') : L.mode === 'quiz' && L.right / L.total < 0.7 ? '10문제 중 7개를 맞히면 스탬프를 받아요. 복습하고 다시 도전해 보세요.' : perfect ? '한 번도 안 틀렸어요. 완벽해요!' : '틀린 문장은 오답 바구니에서 다시 만나요.'}</p>
 <div class="stats"><div><b>${L.right}/${L.total}</b><span>맞힌 문제</span></div><div><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b><span>걸린 시간</span></div><div><b>+${gain}</b><span>걸음</span></div></div>
 <div class="list ${CO.cls}">${items.map(x => `<div class="row"><button class="spk" data-t="${esc(x.t)}" style="width:38px;height:38px" aria-label="듣기">${I.spk}</button><div>${rb(x.t)}<small>${esc(x.k)}</small></div></div>`).join('')}</div>
 ${mile ? `<div class="box" style="text-align:center;margin:12px 0"><b style="font-family:Jua;font-size:20px;color:var(--tang)">${mile.n}일 연속 걷기!</b><p style="margin:4px 0 0;color:var(--mute);font-size:14px">${mile.gift ? '기념으로 걸음 지키기를 1개 드렸어요. 하루를 빠져도 기록이 이어져요.' : '꾸준히 걷고 있어요. 이 기세 그대로!'}</p></div>` : ''}
 ${canBonus ? `<button class="cta" id="bonus" style="background:var(--tang)">보너스 도전 · 어려운 5문제</button>` : ''}${items.length ? '<button class="cta" id="ear">귀로 걷기 · 이어 듣기</button>' : ''}<button class="ghost" id="back">지도로 돌아가기</button></section>`;
 tabs.hidden = true; view.classList.add('lesson');
 view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => say(b.dataset.t));
 $('bonus') && ($('bonus').onclick = () => startBonus(L.u, L.i));
 if ($('ear')) $('ear').onclick = () => { let k = 0; const ss = window.speechSynthesis;
  if (bridge?.speak || !ss) { items.forEach((x, i) => setTimeout(() => say(x.t), i * 3500)); return; }
  const go = () => { if (k >= items.length || !S.set.sound) return; const u = new SpeechSynthesisUtterance(plain(items[k++].t)); u.lang = CO.tts; u.rate = S.set.rate; u.onend = () => setTimeout(go, 700); ss.speak(u); };
  ss.cancel(); go(); };
 $('back').onclick = () => { L = null; S.tab = 'home'; render(); };
}

// ---------- 상황극 ----------
function startPlay(u) { P = { u, k: 0, log: [] }; S.tab = 'play'; renderPlay(); }
function renderPlay() {
 const pl = P.u.play, cl = CO.cls;
 const line = pl.lines[P.k];
 if (line && (!P.log.length || P.log.at(-1).me)) { P.log.push({ t: line.t, k: line.k }); setTimeout(() => say(line.t), 200); }
 let h = `<div class="lhead"><button class="x" id="quit" aria-label="그만하기">${I.x}</button><div><h3 style="font-size:19px">${esc(pl.title)}</h3><small style="color:var(--mute)">상대 말을 듣고 알맞은 대답을 골라요</small></div></div><div class="chat ${cl}">`;
 P.log.forEach(m => { h += m.me ? `<div class="bub me">${rb(m.t)}</div>` : `<div class="who">${esc(pl.who)}</div><div class="bub them"><button class="spk" data-t="${esc(m.t)}" aria-label="듣기">${I.spk}</button><div>${rb(m.t)}<small>${esc(m.k)}</small></div></div>`; });
 h += '</div>';
 const voice = line && canListen() && !P.opts;
 if (voice) h += `<div class="picks ${cl}" id="picks"><p id="pnote">말로 대답해 보세요. 마이크를 누르고 말하면 돼요.</p><div class="row2"><button class="ghost" id="showOpts">보기에서 고르기</button><button class="cta" id="pmic" style="flex:1">말로 대답하기</button></div></div>`;
 else if (line) h += `<div class="picks ${cl}" id="picks"><p>어떻게 대답할까요?</p>${line.o.map((o, i) => `<button class="opt" data-i="${i}">${rb(o[0])}</button>`).join('')}</div>`;
 else h += `<div class="picks"><div style="display:flex;gap:12px;align-items:center"><div class="pop" style="width:64px;flex:none">${gyul('happy')}</div><div><b>${esc(pl.title)} 완료</b><br><small style="color:var(--mute)">대화 문장은 복습에도 들어가요.</small></div></div><button class="cta" id="back">지도로 돌아가기</button></div>`;
 view.innerHTML = h; tabs.hidden = true; view.classList.add('lesson');
 view.querySelector('.chat').lastElementChild?.scrollIntoView?.({ block: 'end' });
 view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => say(b.dataset.t));
 $('quit').onclick = () => { P = null; S.tab = 'home'; render(); };
 if (!line) { const id = P.u.no + '-play'; if (!S.done.includes(id)) { S.done.push(id); addSteps(30); } save(); $('back').onclick = () => { P = null; S.tab = 'home'; render(); }; return; }
 if (voice) {
  $('showOpts').onclick = () => { P.opts = true; renderPlay(); };
  $('pmic').onclick = () => { $('pnote').textContent = '듣고 있어요…'; listen(h => {
   const best = line.o.map(o => ({ o, r: similar(h, o[0]) })).sort((x, y) => y.r - x.r)[0];
   if (best.o[1] && best.r >= .6) { chime(true); P.log.push({ t: best.o[0], me: true }); P.k++; setTimeout(renderPlay, 700); }
   else { chime(false); $('pnote').textContent = `들은 말: ${h} · ${best.o[1] ? '조금 달라요. 다시 말해 볼까요?' : best.o[2] || '다시 말해 볼까요?'}`; }
  }, () => { P.opts = true; renderPlay(); toast('음성 인식을 쓸 수 없어서 보기로 바꿨어요.'); }); };
  return;
 }
 view.querySelectorAll('#picks .opt').forEach(b => b.onclick = () => {
  const o = line.o[+b.dataset.i];
  if (o[1]) { chime(true); say(o[0]); P.log.push({ t: o[0], me: true }); P.k++; P.opts = false; setTimeout(renderPlay, 900); }
  else { chime(false); b.classList.add('no', 'shake'); setTimeout(() => b.classList.remove('shake'), 400); toast(o[2]); }
 });
}

// ---------- 복습 탭 ----------
function review() {
 const due = dueItems(), t = TODAY();
 const known = Object.keys(S.know).filter(id => ITEMS[id]).sort((a, b) => S.know[a].due - S.know[b].due);
 const when = d => d <= t ? '오늘' : d === t + 1 ? '내일' : (d - t) + '일 뒤';
 view.innerHTML = `<section class="page"><h2>복습</h2><p>잊을 때쯤 다시 만나도록 문장마다 다음 복습일을 정해요. 맞히면 간격이 길어지고, 틀리면 바로 다시 나와요.</p>
 <div class="box"><div class="big3"><b>${due.length}</b><span>개가 오늘 복습할 차례예요</span></div>${due.length ? `<button class="cta" id="rev" style="margin-top:12px">복습 시작 · 최대 10문제</button>` : `<p style="margin:8px 0 0;color:var(--mute);font-size:14px">${known.length ? '오늘 몫은 다 했어요.' : '레슨을 하나 마치면 여기에 복습할 문장이 쌓여요.'}</p>`}</div>
 <div class="box"><h3>단어 카드</h3><p style="margin:0 0 10px;color:var(--mute);font-size:14px">배운 단어를 예문과 함께 카드로 외워요. 오늘 볼 카드 ${wordQueue().length}장.</p><button class="cta" id="wcard">단어 카드 시작</button></div>
 ${extraBoxes()}
 <div class="box"><h3>문장장</h3><p style="margin:0 0 10px;color:var(--mute);font-size:14px">배운 문장을 찾아 듣고, 자주 쓸 문장은 별표로 모아요.</p><button class="cta" id="book">문장장 열기</button></div>
 <div class="box"><h3>대화 라디오</h3><p style="margin:0 0 10px;color:var(--mute);font-size:14px">배운 상황 대화를 라디오처럼 이어서 들어요. '나' 대사가 나오면 따라 말해 보세요.</p><button class="cta" id="radio">라디오 켜기</button></div>
 <div class="box"><h3>귀로 걷기</h3><p style="margin:0 0 10px;color:var(--mute);font-size:14px">화면을 보지 않고 '한국어 → 먼저 말해 보기 → 정답' 순서로 이어 들어요. 출퇴근길에 좋아요.</p><button class="cta" id="audio">오디오로 복습하기</button></div>
 <div class="box"><h3>오답 바구니 <span style="color:var(--mute);font-family:'Noto Sans KR';font-size:14px">${S.basket.filter(id => ITEMS[id]).length}개</span></h3>${S.basket.filter(id => ITEMS[id]).length ? `<div class="list ${CO.cls}" style="border:0;padding:0;margin:0">${S.basket.filter(id => ITEMS[id]).map(id => `<div class="row"><button class="spk" data-t="${esc(ITEMS[id].t)}" style="width:38px;height:38px" aria-label="듣기">${I.spk}</button><div>${rb(ITEMS[id].t)}<small>${esc(ITEMS[id].k)}</small></div></div>`).join('')}</div>` : `<p style="margin:0;color:var(--mute);font-size:14px">비어 있어요. 틀린 문장이 여기 담겼다가 맞히면 빠져요.</p>`}</div>
 ${known.length ? `<div class="box"><h3>문장별 다음 복습일</h3><div class="list ${CO.cls}" style="border:0;padding:0;margin:0">${known.map(id => `<div class="row"><div>${rb(ITEMS[id].t)}<small>${esc(ITEMS[id].k)}</small></div><span style="font-size:13px;font-weight:700;color:${S.know[id].due <= t ? 'var(--tang)' : 'var(--mute)'};flex:none">${when(S.know[id].due)}</span></div>`).join('')}</div></div>` : ''}</section>`;
 view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => say(b.dataset.t));
 $('rev') && ($('rev').onclick = startReview);
 $('audio').onclick = startAudio;
 $('book').onclick = () => { S.tab = 'book'; render(); };
 $('radio').onclick = startRadio;
 $('wcard').onclick = startWords;
 bindExtraBoxes();
}

// ---------- 기록 탭 ----------
function levelBox() {
 const L = LVS(); if (!L.length) return '';
 const udone = u => u.lessons.every((_, i) => S.done.includes(u.no + '-' + i)) && S.done.includes(u.no + '-quiz');
 const cur = (CO.units.find(u => !udone(u)) || {}).level;
 return `<div class="box"><h3>수준표</h3><p style="margin:0 0 10px;font-size:13px;color:var(--mute)">${esc(CO.levelNote || '')}</p>${L.map(l => { const us = CO.units.filter(u => u.level === l.id), d = us.filter(udone).length, pc = us.length ? Math.round(d / us.length * 100) : 0;
  return `<div style="margin:0 0 12px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline"><b style="font-size:15px">${esc(l.id)} ${esc(l.name)}${l.id === cur ? ' <span class="lvb">지금</span>' : ''}</b><span style="font-size:13px;color:var(--mute)">코스 ${d}/${us.length}</span></div><div class="prog" style="margin:6px 0 4px"><i style="width:${pc}%"></i></div><p style="margin:0;font-size:13px;color:var(--mute)">${esc(l.can)}</p></div>`; }).join('')}</div>`;
}
function log() {
 const now = new Date(), y = now.getFullYear(), m = now.getMonth(), first = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate(), td = now.getDate();
 let cal = '일월화수목금토'.split('').map(x => `<b>${x}</b>`).join('') + '<span></span>'.repeat(first);
 for (let i = 1; i <= n; i++) { const d = dayNo(new Date(y, m, i)); cal += `<span class="${stepsOn(d) ? 'on' : S.frozen[d] ? 'ice' : ''} ${i === td ? 'today' : ''}" ${S.frozen[d] && !stepsOn(d) ? 'title="걸음 지키기로 이어진 날"' : ''}>${i}</span>`; }
 const t = TODAY(), wd = (now.getDay() + 6) % 7, mon = t - wd;
 const thisW = [...Array(7)].map((_, i) => stepsOn(mon + i)), lastW = [...Array(7)].map((_, i) => stepsOn(mon - 7 + i));
 const mx = Math.max(goalSteps(), ...thisW, ...lastW), sum = a => a.reduce((x, y) => x + y, 0);
 const learned = Object.keys(S.know).filter(id => ITEMS[id]).length;
 view.innerHTML = `<section class="page"><h2>기록</h2><p>${m + 1}월 · 연속 ${streak()}일 · 익힌 ${CO.itemWord} ${learned}개</p>
 <div class="box"><div class="cal">${cal}</div><p style="margin:10px 0 0;font-size:13px;color:var(--mute)">걸음 지키기 ${S.freeze}개 남음 · 하루를 빠지면 자동으로 써서 연속 기록을 이어 줘요. 7일, 14일, 30일… 연속 기념일마다 1개씩(최대 2개) 받아요.${S.bonus ? ` · 보너스 별 ${S.bonus}개` : ''}</p></div>
 ${levelBox()}
 <div class="box"><h3>스탬프</h3><div class="stamps">${CO.units.map(u => `<div>${stampSvg(u, S.stamps.includes(u.no))}${esc(u.title)}</div>`).join('')}</div></div>
 <div class="box"><h3>이번 주 ${sum(thisW)}걸음 <span style="color:var(--mute);font-family:'Noto Sans KR';font-size:14px">지난주 ${sum(lastW)}</span></h3><div class="bars">${thisW.map((v, i) => `<div><i style="height:${lastW[i] / mx * 100}%"></i><i class="this" style="height:${v / mx * 100}%"></i></div>`).join('')}</div><div class="days">${'월화수목금토일'.split('').map(x => `<span>${x}</span>`).join('')}</div><div class="key"><span><i style="background:var(--tang)"></i>이번 주</span><span><i style="background:var(--stone)"></i>지난주</span></div></div></section>`;
}

// ---------- 설정 탭 ----------
function settings() {
 const st = S.set;
 view.innerHTML = `<section class="page"><h2>설정</h2><p>${esc(CO.name)} · ${esc(CO.version)}</p>
 <div class="box">
  <div class="set"><div>하루 목표<small>5분은 약 100걸음, 레슨 하나쯤이에요</small></div><div class="pills">${[5, 10, 15].map(g => `<button data-g="${g}" aria-pressed="${st.goal === g}">${g}분</button>`).join('')}</div></div>
  <div class="set"><div>단원 끝 상황극<small>지도에 상황극 정류장을 보여요</small></div><button class="sw" id="sw-play" role="switch" aria-checked="${st.play}" aria-label="단원 끝 상황극"></button></div>
  <div class="set"><div>소리와 진동</div><button class="sw" id="sw-sound" role="switch" aria-checked="${st.sound}" aria-label="소리와 진동"></button></div>
  <div class="set"><div>읽어 주는 속도</div><input type="range" id="rate" min="0.6" max="1.2" step="0.1" value="${st.rate}" aria-label="읽어 주는 속도"></div>
  ${CO.furigana ? `<div class="set"><div>후리가나<small>한자 위에 읽는 법</small></div><button class="sw" id="sw-furi" role="switch" aria-checked="${st.furi}" aria-label="후리가나"></button></div>
  <div class="set"><div>한글 발음 도움말</div><button class="sw" id="sw-read" role="switch" aria-checked="${st.read}" aria-label="한글 발음 도움말"></button></div>` : ''}
  <div class="set"><div>알림 시각<small>앱(APK)에서 하루 한 번, 이미 공부한 날은 안 보내요</small></div><input type="time" id="alarm" value="${st.alarm}"></div>
 </div>
 <div class="box"><div class="set"><div>레벨 테스트<small>이미 아는 코스를 건너뛰어요. 지금까지 기록은 그대로예요</small></div><button class="ghost" id="replace" style="width:auto;margin:0;padding:8px 14px">다시 하기</button></div>
  <div class="set"><div>오프라인 사용<small>${offlineReady ? '준비됐어요. 인터넷이 없어도 앱이 열려요' : '한 번 인터넷으로 열면 그다음부터 인터넷 없이도 열려요'}</small></div></div></div>
 <div class="box"><h3>기록 옮기기</h3><p style="margin:0 0 10px;color:var(--mute);font-size:14px">기록은 이 기기 안에만 저장돼요. 다른 기기로 옮길 때 복사해서 붙여 넣어요.</p>
  <textarea id="data" aria-label="기록 데이터" placeholder="옮길 기록을 여기에 붙여 넣으세요"></textarea>
  <div class="row2"><button class="ghost" id="copy">내 기록 복사</button><button class="ghost" id="paste">붙여 넣은 기록 가져오기</button></div>
  <button class="ghost" id="reset">기록 모두 지우기</button><p id="msg" style="margin:8px 0 0;font-size:13px;color:var(--mute)"></p></div></section>`;
 view.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { st.goal = +b.dataset.g; save(); settings(); });
 $('replace').onclick = startPlacement;
 [['sw-play', 'play'], ['sw-sound', 'sound'], ['sw-furi', 'furi'], ['sw-read', 'read']].forEach(([id, k]) => { const b = $(id); if (b) b.onclick = () => { st[k] = !st[k]; save(); b.setAttribute('aria-checked', st[k]); }; });
 $('rate').oninput = e => { st.rate = +e.target.value; save(); }; $('rate').onchange = () => say(CO.sample);
 $('alarm').onchange = e => { st.alarm = e.target.value; save(); bridge?.setAlarm?.(st.alarm); };
 $('copy').onclick = () => { const txt = JSON.stringify(S); $('data').value = txt; navigator.clipboard?.writeText(txt).then(() => $('msg').textContent = '복사했어요. 다른 기기의 같은 칸에 붙여 넣으세요.', () => $('msg').textContent = '칸에 표시했어요. 길게 눌러 복사하세요.'); };
 $('paste').onclick = () => { try { const s = load($('data').value); if (!s.know || !s.days) throw 0; S = s; S.tab = 'set'; save(); $('msg').textContent = '가져왔어요.'; } catch (e) { $('msg').textContent = '기록 형식이 맞지 않아요. 복사한 내용을 그대로 붙여 넣어 주세요.'; } };
 let armed = false;
 $('reset').onclick = () => { if (!armed) { armed = true; $('reset').textContent = '한 번 더 누르면 모두 지워져요'; return; } const keep = S.set; S = load('{}'); S.set = keep; S.tab = 'set'; save(); toast('기록을 모두 지웠어요.'); settings(); };
}

// ---------- 새 학습 단계 (대화 · 패턴 팁 · 따라 말하기 · 떠올려 말하기 · 바꿔 말하기 · 받아쓰기) ----------
const canListen = () => !!(bridge?.listen || window.SpeechRecognition || window.webkitSpeechRecognition);
const normWords = x => plain(x).toLowerCase().replace(/[’']/g, "'").replace(/[.,!?。、？！「」~]/g, ' ').split(/\s+/).filter(Boolean);
function similar(a, b) {
 if (CO.join === '') { // 일본어: 글자 단위 최장 공통 부분열
  const x = plain(a).replace(/[\s。、？！.,!?]/g, ''), y = plain(b).replace(/[\s。、？！.,!?]/g, '');
  if (!x.length || !y.length) return 0;
  const dp = Array(y.length + 1).fill(0);
  for (let i = 1; i <= x.length; i++) { let prev = 0; for (let j = 1; j <= y.length; j++) { const tmp = dp[j]; dp[j] = x[i - 1] === y[j - 1] ? prev + 1 : Math.max(dp[j], dp[j - 1]); prev = tmp; } }
  return dp[y.length] / Math.max(x.length, y.length);
 }
 const A = normWords(a), B = normWords(b); if (!A.length || !B.length) return 0;
 const pool = B.slice(); let hit = 0; A.forEach(w => { const i = pool.indexOf(w); if (i >= 0) { hit++; pool.splice(i, 1); } });
 return hit / Math.max(A.length, B.length);
}
const STEP_NAME = { dialog: '대화로 만나기', tip: '오늘의 패턴', shadow: '따라 말하기', recall: '떠올려 말하기', sub: '바꿔 말하기', dict: '받아쓰기', gram: '문법 노트', gq: '문법 연습', write: '직접 써 보기', story: '이야기', sq: '이야기 문제', long: '긴 듣기', speak: '말하기 과제' };
const hira = x => String(x).replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const kanaOf = x => String(x).replace(/\[([^|\]]+)\|([^\]]+)\]/g, '$2');
function stepHead(q) {
 const p = L.k / L.qs.length * 100;
 return `<div class="lhead"><button class="x" id="quit" aria-label="그만하기">${I.x}</button><div class="prog" role="progressbar" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div></div><section class="q"><div class="kind">${q.retry ? '오답 바구니에서 한 번 더 · ' : ''}${STEP_NAME[q.y]}</div>`;
}
function bindQuit() { $('quit').onclick = () => { if (L.total) { addSteps(L.right * 10); save(); } L = null; S.tab = 'home'; render(); toast('오늘 걸은 만큼은 기록돼요.'); }; }
function mount(html) { view.innerHTML = html; tabs.hidden = true; view.classList.add('lesson'); view.scrollTop = 0; bindQuit(); }

function renderStep(q) {
 L.answered = false;
 const cl = CO.cls, les = L.u?.lessons[L.i];
 if (q.y === 'dialog') {
  const lines = les.dialog; L.dl = L.dl || 1;
  const bub = (m, i) => m.me ? `<div class="bub me ${i === L.dl - 1 ? 'pop' : ''}">${rb(m.t)}<small style="color:inherit;opacity:.8">${esc(m.k)}</small></div>` : `<div class="who">${esc(m.w)}</div><div class="bub them"><button class="spk" data-t="${esc(m.t)}" aria-label="듣기">${I.spk}</button><div>${rb(m.t)}<small>${esc(m.k)}</small></div></div>`;
  mount(stepHead(q) + `<p style="margin:0 0 10px;color:var(--mute)">${esc(les.scene || '상황 대화를 들어 보세요. 오늘 배울 문장이 이 안에 있어요.')}</p><div class="chat ${cl}" style="padding:0">${lines.slice(0, L.dl).map(bub).join('')}</div></section>
   <div class="foot"><button class="cta" id="go">${L.dl < lines.length ? '다음 줄 듣기' : '다 들었어요'}</button><button class="ghost" id="again">처음부터 다시 듣기</button></div>`);
  view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => say(b.dataset.t));
  view.querySelector('.chat').lastElementChild?.scrollIntoView?.({ block: 'end' });
  const cur = lines[L.dl - 1].t, mark = L.dl; setTimeout(() => { if (L && L.dl === mark && L.qs[L.k] === q) say(cur); }, 200);
  $('go').onclick = () => { if (L.dl < lines.length) { L.dl++; renderStep(q); } else { L.dl = 0; next(); } };
  $('again').onclick = () => { L.dl = 1; renderStep(q); };
  return;
 }
 if (q.y === 'tip') {
  const pt = les.pattern, ex = [les.items.find(x => x.id === pt.from) || les.items[0], ...pt.subs];
  mount(stepHead(q) + `<div class="box" style="background:var(--main2);border:0"><div class="big ${cl}" style="font-size:26px;margin:0">${rb(pt.p)}</div><p style="margin:4px 0 0;font-weight:700">${esc(pt.k)}</p></div>
   <p style="margin:0 0 12px;line-height:1.6">${esc(pt.tip)}</p><div class="list ${cl}">${ex.map(x => `<div class="row"><button class="spk" data-t="${esc(x.t)}" style="width:38px;height:38px" aria-label="듣기">${I.spk}</button><div>${rb(x.t)}<small>${esc(x.k)}</small></div></div>`).join('')}</div></section>
   <div class="foot"><button class="cta" id="go">알겠어요</button></div>`);
  view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => say(b.dataset.t));
  $('go').onclick = next;
  return;
 }
 if (q.y === 'gram') {
  const G = les.grammar;
  mount(stepHead(q) + `<h3 style="font-size:20px;margin:0 0 10px">${rb(G.t)}</h3><div class="box" style="background:var(--main2);border:0;line-height:1.7">${G.d.split('\n').map(x => `<p style="margin:0 0 8px">${rb(x)}</p>`).join('')}</div>
   <div class="list ${cl}">${G.ex.map(([t, k]) => `<div class="row"><button class="spk" data-t="${esc(t)}" style="width:38px;height:38px" aria-label="듣기">${I.spk}</button><div>${rb(t)}<small>${esc(k)}</small></div></div>`).join('')}</div></section>
   <div class="foot"><button class="cta" id="go">알겠어요, 연습할게요</button></div>`);
  view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => say(b.dataset.t));
  $('go').onclick = next; return;
 }
 if (q.y === 'gq' || q.y === 'sq') {
  const g = q.y === 'gq' ? (q.les || les).grammar.q[q.g] : (q.st || L.u.story).qs[q.i];
  const parts = (g.s || '').split('___');
  const body = q.y === 'gq' ? `<p style="margin:0 0 6px;color:var(--mute)">${esc(g.k || '빈칸에 알맞은 말을 고르세요')}</p><div class="big ${cl}"><span>${rb(parts[0])} <span class="blank" id="bl">?</span> ${rb(parts[1] || '')}</span></div>`
   : `<p style="margin:0 0 6px;color:var(--mute)">이야기 내용을 떠올려 보세요</p><div class="big" style="font-size:20px">${esc(g.q)}</div>`;
  mount(stepHead(q) + body + `<div class="opts ${cl}">${shuffle([g.a, ...g.o]).map(o => `<button class="opt" data-v="${esc(o)}">${rb(o)}</button>`).join('')}</div></section><div class="foot" id="foot"><button class="cta" id="check" disabled>확인</button></div>`);
  view.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (L.answered) return; view.querySelectorAll('.opt').forEach(o => o.setAttribute('aria-pressed', o === b)); L.sel = b.dataset.v; $('check').disabled = false; if ($('bl')) $('bl').innerHTML = rb(L.sel); });
  $('check').onclick = () => { if (L.answered) return next(); const ok = L.sel === g.a;
   view.querySelectorAll('.opt').forEach(o => { if (o.dataset.v === g.a) o.classList.add('ok'); else if (o.getAttribute('aria-pressed') === 'true') o.classList.add('no'); });
   L.total++; if (ok) L.right++; else if (!q.retry && !L.noRetry) L.qs.push(Object.assign({}, q, { retry: true }));
   feedback(ok, q, q.y === 'gq' ? { t: g.s.replace('___', g.a) } : null);
   const p = document.createElement('p'); p.style.cssText = 'display:block;margin:6px 0 10px;line-height:1.6;font-weight:500'; p.textContent = g.why || (ok ? '' : '정답: ' + plain(g.a)); if (p.textContent) $('foot').insertBefore(p, $('next')); };
  return;
 }
 if (q.y === 'story') {
  const st = q.st || L.u.story, lines = st.lines; L.dl = L.dl || 1; L.ko = !!L.ko;
  const bub = (m, i) => `<div class="who">${esc(m[0])}</div><div class="bub ${m[0] === '나' ? 'me' : 'them'} ${i === L.dl - 1 ? 'pop' : ''}">${m[0] === '나' ? '' : `<button class="spk" data-t="${esc(m[1])}" aria-label="듣기">${I.spk}</button>`}<div>${rb(m[1])}${L.ko ? `<small style="color:inherit;opacity:.8">${esc(m[2])}</small>` : ''}</div></div>`;
  mount(stepHead(q) + `<h3 style="font-size:19px;margin:0 0 4px">${esc(st.title)}</h3><p style="margin:0 0 10px;color:var(--mute)">${esc(st.intro || '먼저 귀로 듣고, 모르는 부분만 해석을 켜 보세요.')}</p><div class="pills" style="margin-bottom:10px"><button id="koT" aria-pressed="${L.ko}">해석 보기</button></div><div class="chat ${cl}" style="padding:0">${lines.slice(0, L.dl).map(bub).join('')}</div></section>
   <div class="foot"><button class="cta" id="go">${L.dl < lines.length ? '다음 줄' : '이야기 문제 풀기'}</button></div>`);
  view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => say(b.dataset.t));
  view.querySelector('.chat').lastElementChild?.scrollIntoView?.({ block: 'end' });
  const cur = lines[L.dl - 1][1], mark = L.dl; setTimeout(() => { if (L && L.dl === mark && L.qs[L.k] === q) say(cur); }, 200);
  $('koT').onclick = () => { L.ko = !L.ko; renderStep(q); };
  $('go').onclick = () => { if (L.dl < lines.length) { L.dl++; renderStep(q); } else { L.dl = 0; next(); } };
  return;
 }
 if (q.y === 'long') {
  const st = q.st, lines = st.lines; L.scr = !!L.scr;
  mount(stepHead(q) + `<h3 style="font-size:19px;margin:0 0 4px">${esc(st.title)}</h3><p style="margin:0 0 12px;color:var(--mute)">대본 없이 처음부터 끝까지 들어요. 두 번 들어도 괜찮아요. 다 들은 뒤 문제를 풀어요.</p>
   <div class="listen"><button id="playAll" aria-label="처음부터 듣기">${I.spk}</button><button class="slow" id="stopAll">멈추기</button></div><p class="mnote" id="lnote">${lines.length}줄짜리 이야기예요.</p>
   <div class="pills" style="margin:6px 0 10px"><button id="scrT" aria-pressed="${L.scr}">대본 보기</button></div>
   ${L.scr ? `<div class="list ${cl}" style="margin:0">${lines.map(m => `<div class="row"><div>${m[0] === '이야기' ? '' : `<b style="font-size:13px">${esc(m[0])}</b> `}${rb(m[1])}<small>${esc(m[2])}</small></div></div>`).join('')}</div>` : ''}</section>
   <div class="foot"><button class="cta" id="go">문제 풀기</button></div>`);
  let tm = []; const stop = () => { tm.forEach(clearTimeout); tm = []; if (window.speechSynthesis) speechSynthesis.cancel(); if (bridge?.stop) try { bridge.stop(); } catch (e) {} };
  const playAll = () => { stop(); $('lnote').textContent = '듣는 중이에요…'; let at = 0; lines.forEach((m, i) => { tm.push(setTimeout(() => { if (L && L.qs[L.k] === q) say(m[1]); if (i === lines.length - 1) tm.push(setTimeout(() => { if ($('lnote')) $('lnote').textContent = '다 들었어요. 한 번 더 듣거나 문제를 풀어 보세요.'; }, 2500)); }, at)); at += 1400 + plain(m[1]).length * (CO.join === '' ? 170 : 75) / (S.set.rate || 1); }); };
  $('playAll').onclick = playAll; $('stopAll').onclick = () => { stop(); $('lnote').textContent = '멈췄어요.'; };
  $('scrT').onclick = () => { stop(); L.scr = !L.scr; renderStep(q); };
  $('go').onclick = () => { stop(); L.scr = false; next(); };
  return;
 }
 if (q.y === 'speak') {
  const p = q.p; let left = 30, iv = null;
  mount(stepHead(q) + `<p style="margin:0 0 8px;color:var(--mute)">상대의 말을 듣고 30초 안에 ${esc(CO.langName)}로 대답해 보세요. 정답은 하나가 아니에요.</p>
   <div class="who">${esc(p.w)}</div><div class="bub them ${cl}"><button class="spk" id="say" aria-label="듣기">${I.spk}</button><div>${rb(p.q)}<small>${esc(p.qk)}</small></div></div>
   <div class="big3" style="margin:14px 0 6px"><b id="tmr">30</b><span>초 남았어요</span></div>
   ${canListen() ? `<button class="mic" id="mic" aria-label="말하기">${I.mic}</button>` : ''}<p class="mnote" id="mnote">${canListen() ? '마이크를 누르고 대답해 보세요' : '소리 내어 대답해 보세요'}</p>
   <div id="ansBox" hidden><p style="margin:12px 0 4px;color:var(--mute)">이렇게 대답할 수 있어요</p><div class="bub me ${cl}" style="margin-left:0">${rb(p.a)}<small style="color:inherit;opacity:.8">${esc(p.ak)}</small></div></div></section>
   <div class="foot" id="foot"><button class="cta" id="show">모범 답안 보기</button></div>`);
  const sayQ = () => say(p.q); $('say').onclick = sayQ; setTimeout(() => { if (L && L.qs[L.k] === q) sayQ(); }, 250);
  iv = setInterval(() => { if (!$('tmr') || L.qs[L.k] !== q) return clearInterval(iv); left--; $('tmr').textContent = Math.max(0, left); if (left <= 0) { clearInterval(iv); $('mnote').textContent = '시간이 다 됐어요. 모범 답안과 비교해 보세요.'; } }, 1000);
  if ($('mic')) $('mic').onclick = () => { $('mnote').textContent = '듣고 있어요…'; listen(h => { L.said = h; const r = similar(h, p.a); $('mnote').textContent = `내가 한 말: ${h}${r >= .6 ? ' · 모범 답안과 아주 비슷해요!' : ''}`; }, () => { $('mnote').textContent = '음성 인식을 쓸 수 없어요. 소리 내어 대답해 보세요.'; }); };
  $('show').onclick = () => { clearInterval(iv); $('ansBox').hidden = false; say(p.a);
   $('foot').innerHTML = '<p style="margin:0 0 8px">내 대답은 어땠나요?</p><div class="row2"><button class="ghost" id="no" style="flex:1;margin:0">다시 연습할게요</button><button class="cta" id="yes" style="flex:1">잘 대답했어요</button></div>';
   $('yes').onclick = () => { L.total++; L.right++; next(); }; $('no').onclick = () => { L.total++; next(); }; };
  return;
 }
 const s = q.sub || ITEMS[q.id];
 if (q.y === 'write') {
  const words = s.tiles ? shuffle(s.tiles.map(plain)) : [];
  mount(stepHead(q) + `<p style="margin:0 0 6px;color:var(--mute)">이 말을 ${esc(CO.langName)}로 직접 써 보세요</p><div class="big" style="font-size:21px">${esc(s.k)}</div>
   <textarea id="typed" aria-label="내가 쓴 문장" autocapitalize="off" autocomplete="off" spellcheck="false" style="min-height:76px;font:18px/1.4 'Noto Sans KR',sans-serif" placeholder="여기에 입력"></textarea>
   <p class="mnote" id="hint">${CO.join === '' ? '한자 대신 히라가나로 써도 돼요. ' : '대소문자와 문장부호는 신경 쓰지 않아도 돼요. '}<button class="ghost" id="hintB" style="display:inline;width:auto;margin:0;padding:4px 10px;font-size:13px">힌트 보기</button></p></section>
   <div class="foot" id="foot"><button class="cta" id="check" disabled>확인</button><button class="ghost" id="skipW">모르겠어요</button></div>`);
  $('hintB').onclick = () => { $('hint').innerHTML = '쓰이는 말: ' + words.map(w => `<span class="tile" style="display:inline-block;margin:2px;padding:2px 8px;font-size:14px">${esc(w)}</span>`).join(''); };
  $('typed').oninput = e => $('check').disabled = !e.target.value.trim();
  const grade = ok => { L.total++; if (ok) L.right++; else { L.miss.add(q.id); if (!q.retry && !L.noRetry) L.qs.push(Object.assign({}, q, { retry: true })); }
   if (L.mode !== 'lesson' && !q.retry) learn(q.id, ok, true); feedback(ok, q, s); };
  $('skipW').onclick = () => grade(false);
  $('check').onclick = () => { const v = $('typed').value;
   const r = CO.join === '' ? Math.max(similar(v, s.t), similar(v, kanaOf(s.t))) : (normWords(v).join(' ') === normWords(s.t).join(' ') ? 1 : similar(v, s.t));
   const ok = r >= (CO.join === '' ? .9 : .99); grade(ok);
   if (!ok && r >= .6) { const p = document.createElement('p'); p.style.cssText = 'display:block;margin:6px 0 10px'; p.textContent = '거의 맞았어요. 정답과 한 글자씩 비교해 보세요.'; $('foot').insertBefore(p, $('next')); } };
  return;
 }
 const readLine = s.r && S.set.read ? `<p class="read">${esc(s.r)}</p>` : '';
 if (q.y === 'shadow') {
  mount(stepHead(q) + `<p style="margin:0 0 8px;color:var(--mute)">듣고 바로 소리 내어 따라 말해 보세요</p><div class="big ${cl}"><button class="spk" id="say" aria-label="듣기">${I.spk}</button><span>${rb(s.t)}</span></div>${readLine}<p class="read">${esc(s.k)}</p>
   <div class="listen"><button class="slow" id="slow">천천히</button>${canListen() ? `<button id="mic" aria-label="말하기" style="background:var(--tang)">${I.mic}</button>` : ''}</div><p class="mnote" id="mnote">${canListen() ? '마이크를 누르고 따라 말하면 얼마나 비슷했는지 알려 줘요' : '두세 번 소리 내어 따라 말해 보세요'}</p></section>
   <div class="foot"><button class="cta" id="go">따라 말했어요</button></div>`);
  $('say').onclick = () => say(s.t); $('slow').onclick = () => say(s.t, true);
  setTimeout(() => say(s.t), 250);
  if ($('mic')) $('mic').onclick = () => { $('mnote').textContent = '듣고 있어요…'; listen(h => { const r = similar(h, s.t); $('mnote').textContent = `들은 말: ${h} · ${r >= .8 ? '아주 좋아요!' : r >= .5 ? '거의 비슷해요. 한 번 더!' : '한 번 더 들어 보고 말해 볼까요?'}`; if (r >= .8) chime(true); }, () => { $('mnote').textContent = '음성 인식을 쓸 수 없어요. 소리 내어 따라 말해 보세요.'; }); };
  $('go').onclick = next;
  return;
 }
 if (q.y === 'recall' || q.y === 'sub') {
  const lang = CO.langName;
  mount(stepHead(q) + `<p style="margin:0 0 8px;color:var(--mute)">${q.y === 'sub' ? `패턴 '${esc(plain(les?.pattern?.p || ''))}'을 써서 ` : ''}${lang}로 먼저 말해 보세요</p><div class="big" style="font-size:24px">${esc(s.k)}</div>
   <div id="ansBox" class="${cl}" hidden><div class="big ${cl}" style="font-size:21px;margin-top:10px"><button class="spk" id="say" aria-label="듣기">${I.spk}</button><span>${rb(s.t)}</span></div>${readLine}</div>
   ${canListen() ? `<button class="mic" id="mic" aria-label="말하기">${I.mic}</button>` : ''}<p class="mnote" id="mnote">${canListen() ? '마이크를 누르고 말하거나, 소리 내어 말한 뒤 정답을 보세요' : '소리 내어 말한 뒤 정답을 보세요'}</p></section>
   <div class="foot" id="foot"><button class="cta" id="show">정답 보기</button></div>`);
  const reveal = () => { $('ansBox').hidden = false; $('say').onclick = () => say(s.t); say(s.t);
   $('foot').innerHTML = `<p style="justify-content:center;color:var(--mute)">비슷하게 말했나요?</p><div class="row2"><button class="ghost" id="no">못 했어요</button><button class="cta" id="yes" style="flex:1">맞게 말했어요</button></div>`;
   $('yes').onclick = () => grade(true); $('no').onclick = () => grade(false); };
  const grade = ok => { L.total++; if (ok) L.right++; else if (!q.retry && !L.noRetry) L.qs.push(Object.assign({}, q, { retry: true }));
   if (q.id) { if (!ok) L.miss.add(q.id); if (L.mode !== 'lesson' && !q.retry) learn(q.id, ok, true); }
   feedback(ok, q, s); };
  $('show').onclick = reveal;
  if ($('mic')) $('mic').onclick = () => { $('mnote').textContent = '듣고 있어요…'; listen(h => { const r = similar(h, s.t);
    if (r >= .8) { $('ansBox').hidden = false; $('mnote').textContent = '들은 말: ' + h; grade(true); }
    else { $('mnote').textContent = `들은 말: ${h} · 조금 달라요. 다시 말하거나 정답을 보세요`; } }, () => { $('mnote').textContent = '음성 인식을 쓸 수 없어요. 소리 내어 말한 뒤 정답을 보세요.'; }); };
  return;
 }
 if (q.y === 'dict') {
  mount(stepHead(q) + `<p style="margin:0;color:var(--mute)">들리는 문장을 그대로 써 보세요</p><div class="listen"><button id="say" aria-label="듣기">${I.spk}</button><button class="slow" id="slow">천천히</button></div>
   <textarea id="typed" aria-label="들은 문장" autocapitalize="off" autocomplete="off" spellcheck="false" style="min-height:70px;font:18px/1.4 'Noto Sans KR',sans-serif" placeholder="여기에 입력"></textarea><p class="mnote">${CO.join === '' ? '한자 대신 히라가나로 써도 돼요. 문장부호는 신경 쓰지 않아도 돼요' : '대소문자와 문장부호는 신경 쓰지 않아도 돼요'}</p></section>
   <div class="foot" id="foot"><button class="cta" id="check" disabled>확인</button></div>`);
  $('say').onclick = () => say(s.t); $('slow').onclick = () => say(s.t, true); setTimeout(() => say(s.t), 250);
  $('typed').oninput = e => $('check').disabled = !e.target.value.trim();
  $('check').onclick = () => { const v = $('typed').value; const ok = CO.join === '' ? Math.max(similar(v, s.t), similar(hira(v), hira(kanaOf(s.t)))) >= .9 : (similar(v, s.t) >= .99 || normWords(v).join(' ') === normWords(s.t).join(' '));
   L.total++; if (ok) L.right++; else { L.miss.add(q.id); if (!q.retry && !L.noRetry) L.qs.push(Object.assign({}, q, { retry: true })); }
   if (L.mode !== 'lesson' && !q.retry) learn(q.id, ok, true); feedback(ok, q, s); };
 }
}

// ---------- 오디오 모드 (귀로 걷기) ----------
let AU = null;
function speakThen(text, lang, rate, after) {
 if (!AU) return;
 const t = plain(text);
 const est = () => setTimeout(after, 700 + t.length * (lang.startsWith('ko') ? 140 : CO.join === '' ? 170 : 75) / rate);
 if (bridge?.speak) { try { if (bridge.speak(t, lang, rate)) return est(); } catch (e) {} }
 const ss = window.speechSynthesis; if (!ss) return est();
 try { const u = new SpeechSynthesisUtterance(t); u.lang = lang; u.rate = rate; const v = ss.getVoices().find(v => v.lang.replace('_', '-').startsWith(lang.slice(0, 2))); if (v) u.voice = v;
  let done = false; const fin = () => { if (!done) { done = true; after(); } }; u.onend = fin; u.onerror = fin; ss.speak(u); setTimeout(fin, 1500 + t.length * 200); } catch (e) { est(); }
}
function audioItems() {
 const known = Object.keys(S.know).filter(id => ITEMS[id] && ITEMS[id].kind !== 'kana');
 const ids = known.length ? shuffle(known).slice(0, 20) : Object.values(ITEMS).filter(x => x.kind !== 'kana').slice(0, 6).map(x => x.id);
 return ids.map(id => ITEMS[id]);
}
function startAudio() { AU = { list: audioItems(), k: 0, playing: false, phase: '' }; S.tab = 'audio'; renderAudio(); }
function renderAudio() {
 const a = AU, it = a.list[a.k];
 view.innerHTML = `<div class="lhead"><button class="x" id="quit" aria-label="닫기">${I.x}</button><div><h3 style="font-size:19px">귀로 걷기</h3><small style="color:var(--mute)">한국어를 듣고 먼저 말해 본 뒤 정답을 들어요</small></div></div>
 <section class="q" style="text-align:center"><p style="color:var(--mute);margin:10px 0">${a.k + 1} / ${a.list.length} · ${esc(a.phase || '준비')}</p>
 <div class="big" style="justify-content:center;font-size:22px">${esc(it.k)}</div><div class="big ${CO.cls}" style="justify-content:center;font-size:20px;color:var(--main);min-height:34px">${a.phase === '정답' || a.phase === '한 번 더' ? rb(it.t) : ''}</div>
 <div class="listen"><button id="prev" class="slow" aria-label="이전">이전</button><button id="play" aria-label="${a.playing ? '멈춤' : '재생'}" style="font-size:16px;font-weight:700">${a.playing ? '멈춤' : '재생'}</button><button id="nxt" class="slow" aria-label="다음">다음</button></div>
 <p class="mnote">화면을 켜 둔 채로 걸으면서 들어도 돼요. 알아들은 문장은 그대로 복습 기록에 남지 않아요.</p></section>`;
 tabs.hidden = true; view.classList.add('lesson');
 $('quit').onclick = () => { AU = null; try { speechSynthesis.cancel(); } catch (e) {} try { bridge?.stop?.(); } catch (e) {} S.tab = 'review'; render(); };
 $('play').onclick = () => { a.playing = !a.playing; if (a.playing) { a.phase = ''; run(); } else { try { speechSynthesis.cancel(); } catch (e) {} try { bridge?.stop?.(); } catch (e) {} } renderAudio(); };
 $('prev').onclick = () => { a.k = Math.max(0, a.k - 1); a.phase = ''; renderAudio(); if (a.playing) run(); };
 $('nxt').onclick = () => { a.k = (a.k + 1) % a.list.length; a.phase = ''; renderAudio(); if (a.playing) run(); };
 function run() {
  const my = a.k + ':' + Date.now(); a.tok = my; const still = () => AU === a && a.playing && a.tok === my;
  const it2 = a.list[a.k];
  a.phase = '한국어'; renderAudio();
  speakThen(it2.k, 'ko-KR', 1, () => { if (!still()) return; a.phase = '말해 보세요'; renderAudio();
   setTimeout(() => { if (!still()) return; a.phase = '정답'; renderAudio();
    speakThen(it2.t, CO.tts, S.set.rate, () => { if (!still()) return; a.phase = '한 번 더'; renderAudio();
     setTimeout(() => speakThen(it2.t, CO.tts, S.set.rate * .85, () => { if (!still()) return;
      setTimeout(() => { if (!still()) return; a.k = (a.k + 1) % a.list.length; a.phase = ''; run(); }, 1200); }), 600); }); }, 3200); });
 }
}

// ---------- 더한 기능: 걸음 지키기 · 문장장 · 레벨 테스트 · 대화 라디오 · 보너스 도전 · 오프라인 ----------

// 걸음 지키기: 연속 기록이 끊기는 날을 대신 채워 준다. 처음 1개, 기념일마다 1개씩(최대 2개)
const MILES = [3, 7, 14, 30, 50, 100, 200, 365];
function applyFreeze() {
 const t = TODAY(); let last = t - 1;
 while (last > t - 400 && !active(last)) last--;
 const gap = t - 1 - last; // 통째로 빠진 날 수 (오늘 제외)
 if (gap <= 0 || last <= t - 400) return 0;
 if (gap > S.freeze) return 0;
 for (let d = last + 1; d < t; d++) S.frozen[d] = 1;
 S.freeze -= gap; save(); return gap;
}
function checkMilestone() {
 const n = streak(), m = MILES.filter(x => x <= n && !S.miles.includes(x)).pop();
 if (!m) return null;
 MILES.filter(x => x <= n).forEach(x => { if (!S.miles.includes(x)) S.miles.push(x); });
 let gift = false; if (m >= 7 && S.freeze < 2) { S.freeze++; gift = true; }
 save(); return { n: m, gift };
}

// 문장장
let BK = { q: '', star: false };
function bookItems() {
 const seen = new Set(Object.keys(S.know));
 S.done.forEach(id => { const [no, i] = id.split('-'); const u = CO.units.find(x => String(x.no) === no); const l = u && u.lessons && u.lessons[+i]; if (l) l.items.forEach(x => seen.add(x.id)); });
 return CO.units.map(u => ({ u, items: (u.lessons || []).flatMap(l => l.items).filter(x => seen.has(x.id)) })).filter(g => g.items.length);
}
function book() {
 const groups = bookItems(), q = BK.q.trim().toLowerCase();
 const hit = x => (!BK.star || S.star[x.id]) && (!q || plain(x.t).toLowerCase().includes(q) || x.k.includes(q) || (x.r || '').includes(q));
 const total = groups.reduce((a, g) => a + g.items.length, 0), starN = Object.keys(S.star).filter(id => ITEMS[id] && S.star[id]).length;
 let list = '';
 groups.forEach(g => { const its = g.items.filter(hit); if (!its.length) return;
  list += `<h3 style="margin:18px 0 6px;font-size:16px">${UL(g.u)} ${esc(g.u.title)} <span style="color:var(--mute);font-family:'Noto Sans KR';font-size:13px">${its.length}</span></h3><div class="list ${CO.cls}" style="margin:0">${its.map(x => `<div class="row"><button class="spk" data-t="${esc(x.t)}" style="width:38px;height:38px" aria-label="듣기">${I.spk}</button><div>${rb(x.t)}${x.r && S.set.read ? `<small style="color:var(--main)">${esc(x.r)}</small>` : ''}<small>${esc(x.k)}</small></div><button class="ghost" data-star="${x.id}" aria-pressed="${!!S.star[x.id]}" aria-label="즐겨찾기" style="width:auto;margin:0;padding:6px 10px;flex:none;font-size:18px;color:${S.star[x.id] ? 'var(--tang)' : 'var(--mute)'}">${S.star[x.id] ? '★' : '☆'}</button></div>`).join('')}</div>`; });
 view.innerHTML = `<section class="page"><div style="display:flex;align-items:center;gap:8px"><button class="x" id="bkBack" aria-label="복습으로">${I.x}</button><h2 style="margin:0">문장장</h2></div>
 <p>배운 ${CO.itemWord} ${total}개 · 즐겨찾기 ${starN}개</p>
 <input id="bkQ" type="search" value="${esc(BK.q)}" placeholder="${CO.join === '' ? '일본어나 한국어로 찾기' : '영어나 한국어로 찾기'}" aria-label="문장 찾기" style="width:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:16px 'Noto Sans KR',sans-serif">
 <div class="pills" style="margin-top:10px"><button id="bkAll" aria-pressed="${!BK.star}">전체</button><button id="bkStar" aria-pressed="${BK.star}">즐겨찾기만</button></div>
 ${starN ? `<div class="row2" style="margin-top:10px"><button class="cta" id="bkRev" style="flex:1">즐겨찾기 복습</button><button class="ghost" id="bkEar" style="flex:1;margin:0">즐겨찾기 듣기</button></div>` : ''}
 <div id="bkList">${list || `<p class="note">${total ? '찾는 문장이 없어요.' : '레슨을 하나 마치면 배운 문장이 여기에 모여요.'}</p>`}</div></section>`;
 view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => say(b.dataset.t));
 view.querySelectorAll('[data-star]').forEach(b => b.onclick = () => { const id = b.dataset.star; if (S.star[id]) delete S.star[id]; else S.star[id] = 1; save(); book(); });
 $('bkBack').onclick = () => { S.tab = 'review'; render(); };
 $('bkQ').oninput = e => { BK.q = e.target.value; const pos = e.target.selectionStart; book(); const n = $('bkQ'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (er) {} };
 $('bkAll').onclick = () => { BK.star = false; book(); };
 $('bkStar').onclick = () => { BK.star = true; book(); };
 $('bkRev') && ($('bkRev').onclick = () => { const ids = Object.keys(S.star).filter(id => ITEMS[id]); const qs = reviewQs(shuffle(ids).slice(0, 10)); L = { mode: 'review', title: '즐겨찾기 복습', qs, k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set() }; S.tab = 'lesson'; renderQ(); });
 $('bkEar') && ($('bkEar').onclick = () => { AU = { list: shuffle(Object.keys(S.star).filter(id => ITEMS[id] && ITEMS[id].kind !== 'kana')).map(id => ITEMS[id]), k: 0, playing: false, phase: '' }; if (!AU.list.length) { AU = null; return toast('즐겨찾기한 문장이 없어요.'); } S.tab = 'audio'; renderAudio(); });
}

// 레벨 테스트: 코스마다 몇 문제씩, 앞 코스부터 잘 맞힌 코스는 건너뛴다
function buildPlacement() {
 const us = CO.units.filter(unitOpen), per = Math.max(2, Math.round(20 / us.length));
 const allT = Object.values(ITEMS).filter(x => x.kind !== 'kana').map(x => x.t), allK = Object.values(ITEMS).filter(x => x.kind !== 'kana').map(x => x.k);
 const qs = [];
 us.forEach(u => {
  const its = shuffle(u.lessons.flatMap(l => l.items)).slice(0, per).map(x => ITEMS[x.id]);
  its.forEach((x, k) => {
   if (x.kind === 'kana') { const ks = u.lessons.flatMap(l => l.items); qs.push(k % 2 ? { y: 'mean', id: x.id, pu: u.no, o: [x.k, ...pickOthers(ks.map(y => y.k), x.k, 3)] } : { y: 'listen', id: x.id, pu: u.no, o: [x.t, ...pickOthers(ks.map(y => y.t), x.t, 2)] }); return; }
   qs.push([{ y: 'listen', id: x.id, pu: u.no, o: [x.t, ...pickOthers(allT, x.t, 2)] }, { y: 'order', id: x.id, pu: u.no }, { y: 'mean', id: x.id, pu: u.no, o: [x.k, ...pickOthers(allK, x.k, 3)] }, { y: 'blank', id: x.id, pu: u.no }][k % 4]);
  });
 });
 return qs;
}
function startPlacement() { L = { mode: 'place', title: '레벨 테스트', qs: buildPlacement(), k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set(), noRetry: true }; S.tab = 'lesson'; renderQ(); }
function placeResult() {
 const passed = [];
 for (const u of CO.units.filter(unitOpen)) {
  const qs = L.qs.filter(q => q.pu === u.no); if (!qs.length) continue;
  const ok = qs.filter(q => !L.miss.has(q.id)).length;
  if (ok / qs.length >= 0.66) passed.push(u); else break;
 }
 passed.forEach(u => u.lessons.forEach((l, i) => { const id = u.no + '-' + i; if (!S.done.includes(id)) S.done.push(id); l.items.forEach(x => { if (!S.know[x.id]) learn(x.id, true, false); }); }));
 S.placed = passed.length ? 'p' + passed.length : 'p0';
 const nl = nextLesson();
 if (!passed.length) return '처음부터 차근차근 걸어요. 첫 레슨부터 시작할게요.';
 return `${passed.map(u => UL(u)).join(', ')}는 이미 잘 알고 있어서 건너뛰었어요. ` + (nl ? `${UL(nl.u)} ${nl.u.title}부터 걸어요. ` : '확인 퀴즈로 스탬프를 받아 보세요. ') + '건너뛴 문장도 복습에는 나와요.';
}

// 보너스 도전: 한 번도 안 틀린 레슨 뒤에 나오는 어려운 5문제
function startBonus(u, i) {
 const it = shuffle(u.lessons[i].items);
 if (u.lessons[i].kind === 'kana') { const pool = u.lessons.flatMap(l => l.items); const qs = it.map(x => ({ y: 'listen', id: x.id, o: [x.t, ...pickOthers(pool.map(y => y.t), x.t, 3)] }));
  L = { mode: 'bonus', u, i, title: '보너스 도전', qs, k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set(), noRetry: true }; S.tab = 'lesson'; return renderQ(); }
 const qs = CO.typing ? [{ y: 'dict', id: it[0].id }, { y: 'recall', id: it[1].id }, { y: 'dict', id: it[2].id }, { y: 'recall', id: it[3].id }, { y: 'dict', id: it[4].id }]
  : [{ y: 'recall', id: it[0].id }, { y: 'order', id: it[1].id }, { y: 'recall', id: it[2].id }, { y: 'order', id: it[3].id }, { y: 'recall', id: it[4].id }];
 L = { mode: 'bonus', u, i, title: '보너스 도전', qs, k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set(), noRetry: true }; S.tab = 'lesson'; renderQ();
}

// 대화 라디오: 배운 상황 대화를 이어서 들려준다
function radioList() {
 const ls = [];
 CO.units.forEach(u => (u.lessons || []).forEach((l, i) => { if (l.dialog && S.done.includes(u.no + '-' + i)) ls.push({ u, l }); }));
 if (!ls.length) { const u = CO.units.find(x => (x.lessons || []).some(l => l.dialog)); if (u) ls.push({ u, l: u.lessons.find(l => l.dialog) }); }
 const out = [];
 ls.forEach(({ u, l }) => { out.push({ head: 1, k: `${UL(u)} ${u.title}, ${l.title}`, sub: l.scene || '' }); l.dialog.forEach(d => out.push(d)); });
 return out;
}
function startRadio() { AU = { radio: true, list: radioList(), k: 0, playing: false, phase: '', ko: false }; S.tab = 'audio'; renderRadio(); }
function renderRadio() {
 const a = AU, it = a.list[a.k];
 view.innerHTML = `<div class="lhead"><button class="x" id="quit" aria-label="닫기">${I.x}</button><div><h3 style="font-size:19px">대화 라디오</h3><small style="color:var(--mute)">배운 상황 대화를 처음부터 이어서 들어요</small></div></div>
 <section class="q" style="text-align:center"><p style="color:var(--mute);margin:10px 0">${a.k + 1} / ${a.list.length}</p>
 ${it.head ? `<div class="big" style="justify-content:center;font-size:21px">${esc(it.k)}</div><p style="color:var(--mute)">${esc(it.sub)}</p>`
  : `<p style="margin:0 0 4px;color:var(--mute);font-weight:700">${esc(it.w)}</p><div class="big ${CO.cls}" style="justify-content:center;font-size:21px;color:${it.me ? 'var(--main)' : 'inherit'}">${rb(it.t)}</div><p style="min-height:22px;color:var(--mute)">${a.ko ? esc(it.k) : ''}</p>`}
 <div class="listen"><button id="prev" class="slow" aria-label="이전">이전</button><button id="play" aria-label="${a.playing ? '멈춤' : '재생'}" style="font-size:16px;font-weight:700">${a.playing ? '멈춤' : '재생'}</button><button id="nxt" class="slow" aria-label="다음">다음</button></div>
 <div class="pills" style="justify-content:center;margin-top:14px"><button id="koT" aria-pressed="${a.ko}">해석 보기</button></div>
 <p class="mnote">'나' 대사가 나오면 따라 말해 보세요.</p></section>`;
 tabs.hidden = true; view.classList.add('lesson');
 const stop = () => { try { speechSynthesis.cancel(); } catch (e) {} try { bridge?.stop?.(); } catch (e) {} };
 $('quit').onclick = () => { AU = null; stop(); S.tab = 'review'; render(); };
 $('koT').onclick = () => { a.ko = !a.ko; renderRadio(); };
 $('play').onclick = () => { a.playing = !a.playing; if (a.playing) run(); else stop(); renderRadio(); };
 $('prev').onclick = () => { a.k = Math.max(0, a.k - 1); renderRadio(); if (a.playing) run(); };
 $('nxt').onclick = () => { a.k = (a.k + 1) % a.list.length; renderRadio(); if (a.playing) run(); };
 function run() {
  const my = a.k + ':' + Date.now(); a.tok = my; const still = () => AU === a && a.playing && a.tok === my;
  const x = a.list[a.k];
  const after = () => { if (!still()) return; setTimeout(() => { if (!still()) return; a.k = (a.k + 1) % a.list.length; renderRadio(); run(); }, x.me ? 2600 : 900); };
  if (x.head) speakThen(x.k, 'ko-KR', 1, after); else speakThen(x.t, CO.tts, S.set.rate, after);
 }
}

// 오프라인: 한 번 연 앱은 인터넷 없이도 열리게
let offlineReady = false;
try { if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').then(r => { offlineReady = true; }, () => {}); } catch (e) {}

// 이야기: 코스마다 짧은 이야기를 듣고 읽은 뒤 내용 이해 문제
function startStory(u) { L = { mode: 'story', u, title: '이야기: ' + u.story.title, qs: [{ y: 'story' }, ...u.story.qs.map((_, i) => ({ y: 'sq', i }))], k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set() }; S.tab = 'lesson'; renderQ(); }

// 단어 카드: 배운 레슨의 단어를 예문과 함께, 간격 반복으로
let WC = null;
function wordList() {
 const out = [];
 CO.units.forEach(u => (u.lessons || []).forEach((l, li) => {
  if (l.kind === 'kana' || !l.words || !S.done.includes(u.no + '-' + li)) return;
  l.words.forEach(([w, k], j) => {
   const pw = plain(w), key = CO.join === '' ? (pw.replace(/[ぁ-ん]+$/, '') || pw) : pw.toLowerCase().replace(/^~\s*/, '').split(/[ ,]/)[0];
   const has = k2 => l.items.find(x => (CO.join === '' ? plain(x.t) : plain(x.t).toLowerCase()).includes(k2));
   let ex = has(key); for (let n = key.length - 1; !ex && n >= 2; n--) ex = has(key.slice(0, n));
   out.push({ id: u.no + '-' + li + ':' + j, w, k, ex, u: u.no, ul: UL(u), l: l.title });
  });
 }));
 return out;
}
function wordQueue() {
 const t = TODAY(), all = wordList();
 const due = all.filter(x => S.wk[x.id] && S.wk[x.id].due <= t), fresh = all.filter(x => !S.wk[x.id]).slice(0, 10);
 return [...shuffle(due), ...fresh].slice(0, 20);
}
function startWords() {
 const list = wordQueue();
 if (!list.length) return toast(wordList().length ? '오늘 볼 단어 카드는 다 봤어요.' : '레슨을 하나 마치면 단어 카드가 생겨요.');
 WC = { list, k: 0, flip: false, known: 0, again: new Set() }; S.tab = 'words'; renderWords();
}
function renderWords() {
 const c = WC, x = c.list[c.k];
 tabs.hidden = true; view.classList.add('lesson');
 if (!x) {
  view.innerHTML = `<section class="end"><div class="pop" style="width:120px;margin:0 auto">${gyul('happy')}</div><h2>단어 카드 끝</h2><p style="margin:0;color:var(--mute)">${c.list.length}장 중 ${c.known}장을 알았어요. 모르는 카드는 내일 다시 나와요.</p><button class="cta" id="back">복습으로 돌아가기</button></section>`;
  $('back').onclick = () => { WC = null; S.tab = 'review'; render(); }; return;
 }
 const p = c.k / c.list.length * 100;
 view.innerHTML = `<div class="lhead"><button class="x" id="quit" aria-label="닫기">${I.x}</button><div class="prog"><i style="width:${p}%"></i></div></div>
 <section class="q"><div class="kind">단어 카드 · ${x.ul} ${esc(x.l)}</div>
 <div class="box" style="text-align:center;padding:26px 16px;margin-top:8px"><div class="big ${CO.cls}" style="justify-content:center;font-size:30px;margin:0"><button class="spk" id="sayW" aria-label="듣기">${I.spk}</button><span>${rb(x.w)}</span></div>
 ${c.flip ? `<p style="font-size:20px;font-weight:700;margin:14px 0 6px">${esc(x.k)}</p>${x.ex ? `<div class="row ${CO.cls}" style="justify-content:center;gap:8px;display:flex;align-items:center;margin-top:10px"><button class="spk" id="sayE" style="width:36px;height:36px" aria-label="예문 듣기">${I.spk}</button><div style="text-align:left">${rb(x.ex.t)}<small style="display:block;color:var(--mute)">${esc(x.ex.k)}</small></div></div>` : ''}` : `<p style="color:var(--mute);margin:14px 0 0">뜻을 먼저 떠올려 본 뒤 뒤집어 보세요</p>`}</div></section>
 <div class="foot">${c.flip ? `<div class="row2"><button class="ghost" id="no" style="flex:1;margin:0">모르겠어요</button><button class="cta" id="yes" style="flex:1">알아요</button></div>` : `<button class="cta" id="flip">뒤집기</button>`}</div>`;
 $('quit').onclick = () => { WC = null; S.tab = 'review'; render(); };
 $('sayW').onclick = () => say(x.w); if (!c.flip) setTimeout(() => { if (WC === c && c.list[c.k] === x) say(x.w); }, 200);
 if (c.flip) { if ($('sayE')) $('sayE').onclick = () => say(x.ex.t);
  const grade = ok => { const w = S.wk[x.id] || { ivl: 0, due: 0 };
   if (ok) { w.ivl = w.ivl ? Math.max(1, Math.round(w.ivl * 2.5)) : (c.again.has(x.id) ? 1 : 2); c.known++; addSteps(2); }
   else { w.ivl = 0; if (!c.again.has(x.id)) { c.again.add(x.id); c.list.push(x); } }
   w.due = TODAY() + (ok ? w.ivl : 1); S.wk[x.id] = w; save(); c.k++; c.flip = false; renderWords(); };
  $('yes').onclick = () => grade(true); $('no').onclick = () => grade(false);
 } else $('flip').onclick = () => { c.flip = true; renderWords(); if (x.ex) say(x.ex.t); };
}

// ---------- 단계 종합 시험 · 긴 듣기 · 말하기 과제 · 약점 보기 ----------
const udoneX = u => u.lessons.every((_, i) => S.done.includes(u.no + '-' + i)) && S.done.includes(u.no + '-quiz');
const groupsX = () => [...new Set(CO.units.filter(u => u.lessons && u.lessons.length).map(u => u.group || '코스'))];
function extraBoxes() {
 const gs = groupsX(), ex = S.exam || {};
 const exam = `<div class="box"><h3>단계 종합 시험</h3><p style="margin:0 0 10px;color:var(--mute);font-size:14px">한 단계에서 배운 듣기·뜻·빈칸·문장 만들기·문법·이야기를 섞은 큰 시험이에요. 70점부터 통과예요.</p>${gs.map(g => { const us = CO.units.filter(u => (u.group || '코스') === g), d = us.filter(udoneX).length;
  return `<button class="ghost" data-exam="${esc(g)}" style="display:flex;justify-content:space-between;width:100%;margin:0 0 6px"><span>${esc(g)}</span><span style="color:var(--mute);font-size:13px">코스 ${d}/${us.length}${ex[g] != null ? ` · 최고 ${ex[g]}점` : ''}</span></button>`; }).join('')}</div>`;
 const st = CO.units.filter(u => u.story);
 const long = st.length ? `<div class="box"><h3>긴 듣기</h3><p style="margin:0 0 10px;color:var(--mute);font-size:14px">대본 없이 이야기를 처음부터 끝까지 듣고 내용 문제를 풀어요. 시험 듣기처럼 연습할 수 있어요.</p><div class="pills" style="flex-wrap:wrap">${st.map(u => `<button data-long="${u.no}">${esc(UL(u))} ${esc(u.story.title)}</button>`).join('')}</div></div>` : '';
 const speak = `<div class="box"><h3>말하기 과제</h3><p style="margin:0 0 10px;color:var(--mute);font-size:14px">상대의 질문을 듣고 30초 안에 대답한 뒤 모범 답안과 비교해요. 배운 대화에서 5문제가 나와요.</p><button class="cta" id="speakGo">말하기 과제 시작</button></div>`;
 const wg = Object.entries(S.wg || {}).filter(([k, n]) => n >= 1 && lesByKey(k)?.grammar).sort((a, b) => b[1] - a[1]).slice(0, 5);
 const wi = Object.entries(S.wi || {}).filter(([id, n]) => n >= 1 && ITEMS[id]).sort((a, b) => b[1] - a[1]).slice(0, 8);
 const weak = `<div class="box"><h3>약점 보기</h3>${wg.length || wi.length ? `${wg.length ? `<p style="margin:0 0 6px;font-weight:700">자주 틀린 문법</p>${wg.map(([k, n]) => `<button class="ghost" data-weakg="${k}" style="display:flex;justify-content:space-between;width:100%;margin:0 0 6px;text-align:left"><span>${rb(lesByKey(k).grammar.t)}</span><span style="color:var(--tang);font-size:13px;flex:none">${Math.round(n)}번</span></button>`).join('')}` : ''}${wi.length ? `<p style="margin:10px 0 6px;font-weight:700">자주 틀린 문장 ${wi.length}개</p><button class="cta" id="weakI">약점 문장만 복습</button>` : ''}` : `<p style="margin:0;color:var(--mute);font-size:14px">레슨과 시험에서 틀린 문법과 문장이 여기에 모여요. 아직은 없어요.</p>`}</div>`;
 return weak + exam + long + speak;
}
function lesByKey(k) { const [no, i] = k.split('-'); const u = CO.units.find(x => String(x.no) === no); return u && u.lessons[+i]; }
function bindExtraBoxes() {
 view.querySelectorAll('[data-exam]').forEach(b => b.onclick = () => startExam(b.dataset.exam));
 view.querySelectorAll('[data-long]').forEach(b => b.onclick = () => startLong(CO.units.find(u => String(u.no) === b.dataset.long)));
 view.querySelectorAll('[data-weakg]').forEach(b => b.onclick = () => startWeakG(b.dataset.weakg));
 $('speakGo') && ($('speakGo').onclick = startSpeak);
 $('weakI') && ($('weakI').onclick = () => { const ids = Object.entries(S.wi || {}).filter(([id, n]) => n >= 1 && ITEMS[id]).sort((a, b) => b[1] - a[1]).slice(0, 10).map(e => e[0]); L = { mode: 'review', title: '약점 문장 복습', qs: reviewQs(ids), k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set() }; S.tab = 'lesson'; renderQ(); });
}
function startExam(g) {
 const us = CO.units.filter(u => (u.group || '코스') === g && u.lessons && u.lessons.length);
 const sent = us.flatMap(u => u.lessons.filter(l => l.kind !== 'kana').flatMap(l => l.items));
 const kana = us.flatMap(u => u.lessons.filter(l => l.kind === 'kana').flatMap(l => l.items));
 let qs = [];
 if (kana.length) { const kp = kana.map(x => x.t), kk = kana.map(x => x.k); shuffle(kana).slice(0, sent.length ? 5 : 15).forEach((x, k) => qs.push(k % 2 ? { y: 'mean', id: x.id, o: [x.k, ...pickOthers(kk, x.k, 3)] } : { y: 'listen', id: x.id, o: [x.t, ...pickOthers(kp, x.t, 2)] })); }
 if (sent.length) { const aT = sent.map(x => x.t), aK = sent.map(x => x.k);
  shuffle(sent).slice(0, 10).forEach((x, k) => qs.push([{ y: 'listen', id: x.id, o: [x.t, ...pickOthers(aT, x.t, 2)] }, { y: 'mean', id: x.id, o: [x.k, ...pickOthers(aK, x.k, 3)] }, { y: 'blank', id: x.id }, { y: 'order', id: x.id }, { y: 'write', id: x.id }][k % 5]));
  const gl = us.flatMap(u => u.lessons.map((l, i) => ({ l, k: u.no + '-' + i })).filter(o => o.l.grammar && o.l.grammar.q));
  shuffle(gl).slice(0, 5).forEach(o => qs.push({ y: 'gq', les: o.l, lk: o.k, g: Math.floor(Math.random() * o.l.grammar.q.length) }));
  shuffle(us.filter(u => u.story)).slice(0, 1).forEach(u => u.story.qs.forEach((_, i) => qs.push({ y: 'sq', st: u.story, i }))); }
 if (!qs.length) return toast('이 단계에는 시험 문제가 없어요.');
 qs = shuffle(qs);
 L = { mode: 'exam', g, title: g + ' 단계 시험', qs, k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set(), noRetry: true }; S.tab = 'lesson'; renderQ();
}
function startLong(u) { if (!u || !u.story) return; L = { mode: 'long', u, title: '긴 듣기: ' + u.story.title, qs: [{ y: 'long', st: u.story }, ...u.story.qs.map((_, i) => ({ y: 'sq', st: u.story, i }))], k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set(), noRetry: true }; S.tab = 'lesson'; renderQ(); }
function speakPairs() {
 const out = [], add = (l, only) => (l.dialog || []).forEach((m, i, a) => { const nx = a[i + 1]; if (!m.me && nx && nx.me && /[?？か]\s*$|[?？]/.test(plain(m.t))) out.push({ w: m.w, q: m.t, qk: m.k, a: nx.t, ak: nx.k, done: only }); });
 CO.units.forEach(u => (u.lessons || []).forEach((l, i) => add(l, S.done.includes(u.no + '-' + i))));
 const dn = out.filter(p => p.done); return dn.length >= 5 ? dn : out;
}
function startSpeak() { const ps = shuffle(speakPairs()).slice(0, 5); if (!ps.length) return toast('대화가 있는 레슨을 먼저 걸어 보세요.'); L = { mode: 'speak', title: '말하기 과제', qs: ps.map(p => ({ y: 'speak', p })), k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set(), noRetry: true }; S.tab = 'lesson'; renderQ(); }
function startWeakG(k) { const [no, i] = k.split('-'); const u = CO.units.find(x => String(x.no) === no); if (!u) return; const l = u.lessons[+i];
 L = { mode: 'weakg', u, i: +i, title: '약점 문법: ' + plain(l.grammar.t), qs: [{ y: 'gram' }, ...l.grammar.q.map((_, j) => ({ y: 'gq', g: j }))], k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set() }; S.tab = 'lesson'; renderQ(); }


// ---------- 화면 전환 ----------
function render() {
 tabs.hidden = false; view.classList.remove('lesson');
 if (S.tab === 'lesson' || S.tab === 'play') S.tab = 'home';
 if (S.tab === 'audio') S.tab = 'review';
 if (S.tab === 'words') S.tab = 'review';
 const cur = S.tab === 'book' ? 'review' : S.tab;
 tabs.querySelectorAll('button').forEach(b => { b.removeAttribute('aria-current'); if (b.dataset.tab === cur) b.setAttribute('aria-current', 'page'); });
 ({ home, review, log, set: settings, book })[S.tab](); view.scrollTop = 0; save();
}
tabs.querySelectorAll('button').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; render(); });
try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; } catch (e) {}
window.addEventListener('popstate', () => { if (L || P) { L = P = null; render(); } });
// 안드로이드 뒤로 가기: 레슨·상황극 → 지도, 다른 탭 → 코스, 코스에서는 앱 종료
window.__appBack = () => { if (WC) { WC = null; S.tab = 'review'; render(); return true; } if (S.tab === 'book' && !L && !AU) { S.tab = 'review'; render(); return true; } if (AU) { AU = null; try { speechSynthesis.cancel(); } catch (e) {} try { bridge?.stop?.(); } catch (e) {} S.tab = 'review'; render(); return true; } if (L || P) { L = P = null; S.tab = 'home'; render(); return true; } if (S.tab !== 'home') { S.tab = 'home'; render(); return true; } return false; };
window.onSpeakError = () => { if (!warned) { warned = true; toast('폰에 ' + CO.langName + ' 음성 데이터가 없어요. 설정 > 텍스트 음성 변환에서 ' + CO.langName + ' 음성을 받아 주세요.'); } };
const froze = applyFreeze();
render();
if (froze) setTimeout(() => toast(`걸음 지키기로 ${froze}일 빠진 날을 채웠어요. 연속 기록이 이어져요.`), 600);
}
