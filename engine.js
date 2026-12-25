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
const stampSvg = (u, on) => `<svg viewBox="0 0 100 100"><g ${on?'':'opacity=".22"'}><circle cx="50" cy="50" r="44" fill="none" stroke="${on?CO.theme.stamp:'currentColor'}" stroke-width="4" stroke-dasharray="${on?'0':'6 5'}"/><circle cx="50" cy="50" r="36" fill="${on?'#f28c28':'none'}" stroke="${on?'#f28c28':'currentColor'}" stroke-width="2"/><text x="50" y="47" text-anchor="middle" font-family="Jua" font-size="20" fill="${on?'#fff':'currentColor'}">${u.no}코스</text><text x="50" y="66" text-anchor="middle" font-family="Noto Sans KR" font-size="11" font-weight="700" fill="${on?'#fff':'currentColor'}">${u.stamp||u.title}</text></g></svg>`;

// ---------- 날짜 ----------
const dayNo = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const TODAY = () => dayNo();

// ---------- 상태 ----------
const KEY = CO.id + '-v1';
const dflt = { tab:'home', done:[], stamps:[], basket:[], know:{}, days:{},
 set:{ goal:5, sound:true, rate:0.9, furi:true, read:true, play:true, alarm:'08:30' } };
let S;
const load = raw => { const o = JSON.parse(raw || '{}'); const s = Object.assign(JSON.parse(JSON.stringify(dflt)), o); s.set = Object.assign({}, dflt.set, o.set); return s; };
try { S = load(localStorage.getItem(KEY)); } catch (e) { S = load('{}'); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
window.claude?.hot?.snapshot?.(() => S);

let L = null, P = null;
const $ = id => document.getElementById(id);
const view = $('view'), tabs = $('tabs');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain = s => String(s).replace(/\[([^|\]]+)\|[^\]]+\]/g, '$1');
const rb = s => S.set.furi ? esc(s).replace(/\[([^|\]]+)\|([^\]]+)\]/g, '<ruby>$1<rt>$2</rt></ruby>') : esc(plain(s));
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const pickOthers = (pool, not, n) => shuffle([...new Set(pool.filter(x => x !== not))]).slice(0, n);
let tt; const toast = m => { const t = $('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2800); };

// 모든 문장·글자
const ITEMS = {};
CO.units.forEach(u => (u.lessons || []).forEach((l, li) => l.items.forEach(it => { ITEMS[it.id] = Object.assign({ u: u.no, li, kind: l.kind || 'sent' }, it); })));

// ---------- 소리 ----------
const bridge = window.AndroidBridge;
let warned = false;
function say(text, slow) {
 if (!S.set.sound || !text) return;
 const rate = (slow ? 0.6 : 1) * S.set.rate, t = plain(text);
 if (bridge?.speak) { try { if (bridge.speak(t, CO.tts, rate)) return; } catch (e) {} }
 const ss = window.speechSynthesis;
 if (!ss) { if (!warned) { toast('이 브라우저에선 소리가 안 나와요. 앱(APK)에서는 폰 음성으로 읽어 줘요.'); warned = true; } return; }
 try {
  ss.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = CO.tts; u.rate = rate;
  const v = ss.getVoices().find(v => v.lang.replace('_', '-').startsWith(CO.tts.slice(0, 2)));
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
function streak() { let d = TODAY(), n = 0; if (!stepsOn(d)) d--; while (stepsOn(d) > 0) { n++; d--; } return n; }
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
 let h = `<div class="top"><div class="apptitle">${CO.logo}${esc(CO.name)}</div><div style="display:flex;gap:6px"><div class="chip" title="연속 걷기">${I.foot}${streak()}일</div><div class="chip" title="오늘 걸음" style="color:var(--main)">${I.step}${today}</div></div></div>
 <section class="today"><div><h2>오늘의 걸음</h2><p>${due ? `복습 ${due}개` : '복습할 문장 없음'}${nl ? ` · 다음: ${esc(nl.u.lessons[nl.i].title)}` : ' · 모든 레슨 완료'}</p>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${due ? `<button class="go" id="goRev">복습 ${due}개</button>` : ''}${nl ? `<button class="go" id="goNext" style="${due ? 'background:#ffffff22' : ''}">${due ? '새 레슨' : '바로 시작'}</button>` : ''}</div></div>
 <svg class="ring" viewBox="0 0 36 36" role="img" aria-label="오늘 목표 ${Math.round(pct * 100)}%"><circle cx="18" cy="18" r="15" fill="none" stroke="#ffffff33" stroke-width="5"/><circle cx="18" cy="18" r="15" fill="none" stroke="#f28c28" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(pct * 94.2).toFixed(1)} 94.2" transform="rotate(-90 18 18)"/><text x="18" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${Math.round(pct * 100)}%</text></svg></section>`;
 let gyulPlaced = false;
 CO.units.forEach(u => {
  const open = unitOpen(u);
  h += `<div class="unit ${open ? '' : 'lock'}"><span class="no">${u.no}코스</span><div><h3>${esc(u.title)}</h3><p>${esc(u.sub)}${open ? '' : ' · 준비 중'}</p></div></div>`;
  if (!open) return;
  const st = u.lessons.map((l, i) => ({ t: l.title, id: u.no + '-' + i, i, play: false, kana: l.kind === 'kana' }));
  if (u.play && S.set.play) st.push({ t: u.play.title, id: u.no + '-play', play: true });
  const H = st.length * 104 + 20, pts = st.map((x, k) => [XS[k % XS.length], k * 104 + 62]);
  const path = pts.map((p, k) => k ? `Q ${(pts[k - 1][0] + p[0]) / 2 + (k % 2 ? 14 : -14)} ${(pts[k - 1][1] + p[1]) / 2} ${p[0]} ${p[1]}` : `M ${p[0]} ${p[1]}`).join(' ');
  h += `<div class="map" style="height:${H}px"><svg class="road" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" fill="none" stroke="var(--line)" stroke-width="10" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path d="${path}" fill="none" stroke="var(--road)" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
  let cur = null;
  st.forEach((x, k) => {
   const isDone = S.done.includes(x.id), isOpen = x.play || lessonOpen(u, x.i);
   const isNow = !x.play && isOpen && !isDone && !cur;
   if (isNow) cur = pts[k];
   const cls = 'st' + (x.play ? ' play' : '') + (isDone ? ' done' : '') + (isNow ? ' now' : '') + (x.play && !isDone ? ' open' : '');
   const icon = isDone ? I.chk : x.play ? I.talk : isNow ? (x.kana ? I.kana : I.star) : isOpen ? I.star : I.lock;
   h += `<div class="${cls}" style="left:${pts[k][0]}%;top:${pts[k][1]}px"><button class="dot" data-id="${x.id}" aria-label="${esc(x.t)}${isDone ? ' 완료' : isOpen ? '' : ' 잠김'}">${icon}</button><span>${esc(x.t)}</span>${x.play ? '<em>상황극</em>' : ''}</div>`;
  });
  if (cur && !gyulPlaced) { gyulPlaced = true; h += `<div class="gyul" style="left:calc(${cur[0]}% + ${cur[0] > 50 ? -70 : 70}px);top:${cur[1] - 6}px">${gyul()}</div>`; }
  h += '</div>';
 });
 h += `<p class="note">${esc(CO.footNote)}</p>`;
 view.innerHTML = h;
 $('goRev') && ($('goRev').onclick = startReview);
 $('goNext') && ($('goNext').onclick = () => startLesson(nl.u, nl.i));
 view.querySelectorAll('.dot').forEach(b => b.onclick = () => {
  const [no, rest] = b.dataset.id.split('-'); const u = CO.units.find(x => String(x.no) === no);
  if (rest === 'play') return startPlay(u);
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
 const ord = x => ({ y: 'order', id: x.id });
 const bl = x => ({ y: 'blank', id: x.id });
 return [mean(it[0]), lis(it[1]), ord(it[0]), bl(it[2]), { y: 'match', pairs: les.words }, mean(it[3]), lis(it[4]), ord(it[3]), bl(it[5]), { y: 'speak', id: it[2].id }];
}
function buildReview() {
 const ids = shuffle(dueItems()).slice(0, 10);
 return ids.map((id, k) => { const x = ITEMS[id], u = CO.units.find(v => v.no === x.u);
  if (x.kind === 'kana') { const pool = u.lessons.flatMap(l => l.items.map(y => y.k)); return k % 2 ? { y: 'mean', id, o: [x.k, ...pickOthers(pool, x.k, 3)] } : { y: 'listen', id, o: [x.t, ...pickOthers(u.lessons.flatMap(l => l.items.map(y => y.t)), x.t, 2)] }; }
  const allK = u.lessons.flatMap(l => l.items.map(y => y.k)), allT = u.lessons.flatMap(l => l.items.map(y => y.t));
  return [{ y: 'mean', id, o: [x.k, ...pickOthers(allK, x.k, 3)] }, { y: 'listen', id, o: [x.t, ...pickOthers(allT, x.t, 2)] }, { y: 'order', id }][k % 3]; });
}
function startLesson(u, i) { L = { mode: 'lesson', u, i, title: u.lessons[i].title, qs: buildLesson(u, i), k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set() }; S.tab = 'lesson'; renderQ(); }
function startReview() { const qs = buildReview(); if (!qs.length) return toast('오늘 복습할 문장이 없어요.'); L = { mode: 'review', title: '복습', qs, k: 0, right: 0, total: 0, t0: Date.now(), miss: new Set() }; S.tab = 'lesson'; renderQ(); }

// ---------- 레슨 화면 ----------
const KIND = { mean: '뜻 고르기', listen: '듣고 고르기', order: '단어 배열', blank: '빈칸 채우기', match: '짝 맞추기', speak: '따라 말하기' };
function renderQ() {
 const q = L.qs[L.k], s = q.id ? ITEMS[q.id] : null, cl = CO.cls;
 const kanaQ = s && s.kind === 'kana';
 L.sel = null; L.answered = false;
 const p = L.k / L.qs.length * 100;
 let b = `<div class="lhead"><button class="x" id="quit" aria-label="그만하기">${I.x}</button><div class="prog" role="progressbar" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div></div><section class="q"><div class="kind">${q.retry ? '오답 바구니에서 한 번 더 · ' : ''}${kanaQ ? (q.y === 'mean' ? '글자 소리 고르기' : '듣고 글자 고르기') : KIND[q.y]}</div>`;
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
 if (!ok) { L.miss.add(q.id); if (!q.retry) L.qs.push(Object.assign({}, q, { retry: true })); }
 if (L.mode === 'review' && !q.retry) learn(q.id, ok, true);
 feedback(ok, q, s);
}
const PRAISE = ['맞았어요!', '좋아요, 한 걸음!', '정확해요!', '술술 풀리네요'];
function feedback(ok, q, s) {
 L.answered = true; chime(ok);
 const f = $('foot'); f.className = 'foot ' + (ok ? 'ok' : 'no');
 const ct = answerText(q, s);
 f.innerHTML = `<h3>${ok ? PRAISE[L.k % PRAISE.length] : '괜찮아요, 바구니에 담아 둘게요'}</h3>${ct ? `<p class="${CO.cls}"><button class="spk" id="fsay" style="width:36px;height:36px" aria-label="듣기">${I.spk}</button><span>${ok ? '' : '정답: '}${esc(ct)}</span></p>` : ''}<button class="cta" id="next">계속</button>`;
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
  if (L.u.lessons.every((_, i) => S.done.includes(L.u.no + '-' + i)) && !S.stamps.includes(L.u.no)) { S.stamps.push(L.u.no); newStamp = L.u; }
 } else items = [...new Set(L.qs.map(q => q.id))].map(id => ITEMS[id]);
 save();
 const perfect = L.right === L.total;
 view.innerHTML = `<section class="end"><div class="pop" style="width:${newStamp ? 140 : 120}px;margin:0 auto">${newStamp ? stampSvg(newStamp, true) : gyul('happy')}</div><h2>${newStamp ? newStamp.no + '코스 스탬프!' : L.mode === 'review' ? '복습 끝' : esc(L.title) + ' 도착'}</h2><p style="margin:0;color:var(--mute)">${perfect ? '한 번도 안 틀렸어요. 완벽해요!' : '틀린 문장은 오답 바구니에서 다시 만나요.'}</p>
 <div class="stats"><div><b>${L.right}/${L.total}</b><span>맞힌 문제</span></div><div><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b><span>걸린 시간</span></div><div><b>+${gain}</b><span>걸음</span></div></div>
 <div class="list ${CO.cls}">${items.map(x => `<div class="row"><button class="spk" data-t="${esc(x.t)}" style="width:38px;height:38px" aria-label="듣기">${I.spk}</button><div>${rb(x.t)}<small>${esc(x.k)}</small></div></div>`).join('')}</div>
 <button class="cta" id="ear">귀로 걷기 · 이어 듣기</button><button class="ghost" id="back">지도로 돌아가기</button></section>`;
 tabs.hidden = true; view.classList.add('lesson');
 view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => say(b.dataset.t));
 $('ear').onclick = () => { let k = 0; const ss = window.speechSynthesis;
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
 if (line) h += `<div class="picks ${cl}" id="picks"><p>어떻게 대답할까요?</p>${line.o.map((o, i) => `<button class="opt" data-i="${i}">${rb(o[0])}</button>`).join('')}</div>`;
 else h += `<div class="picks"><div style="display:flex;gap:12px;align-items:center"><div class="pop" style="width:64px;flex:none">${gyul('happy')}</div><div><b>${esc(pl.title)} 완료</b><br><small style="color:var(--mute)">대화 문장은 복습에도 들어가요.</small></div></div><button class="cta" id="back">지도로 돌아가기</button></div>`;
 view.innerHTML = h; tabs.hidden = true; view.classList.add('lesson');
 view.querySelector('.chat').lastElementChild?.scrollIntoView?.({ block: 'end' });
 view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => say(b.dataset.t));
 $('quit').onclick = () => { P = null; S.tab = 'home'; render(); };
 if (!line) { const id = P.u.no + '-play'; if (!S.done.includes(id)) { S.done.push(id); addSteps(30); } save(); $('back').onclick = () => { P = null; S.tab = 'home'; render(); }; return; }
 view.querySelectorAll('#picks .opt').forEach(b => b.onclick = () => {
  const o = line.o[+b.dataset.i];
  if (o[1]) { chime(true); say(o[0]); P.log.push({ t: o[0], me: true }); P.k++; setTimeout(renderPlay, 900); }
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
 <div class="box"><h3>오답 바구니 <span style="color:var(--mute);font-family:'Noto Sans KR';font-size:14px">${S.basket.filter(id => ITEMS[id]).length}개</span></h3>${S.basket.filter(id => ITEMS[id]).length ? `<div class="list ${CO.cls}" style="border:0;padding:0;margin:0">${S.basket.filter(id => ITEMS[id]).map(id => `<div class="row"><button class="spk" data-t="${esc(ITEMS[id].t)}" style="width:38px;height:38px" aria-label="듣기">${I.spk}</button><div>${rb(ITEMS[id].t)}<small>${esc(ITEMS[id].k)}</small></div></div>`).join('')}</div>` : `<p style="margin:0;color:var(--mute);font-size:14px">비어 있어요. 틀린 문장이 여기 담겼다가 맞히면 빠져요.</p>`}</div>
 ${known.length ? `<div class="box"><h3>문장별 다음 복습일</h3><div class="list ${CO.cls}" style="border:0;padding:0;margin:0">${known.map(id => `<div class="row"><div>${rb(ITEMS[id].t)}<small>${esc(ITEMS[id].k)}</small></div><span style="font-size:13px;font-weight:700;color:${S.know[id].due <= t ? 'var(--tang)' : 'var(--mute)'};flex:none">${when(S.know[id].due)}</span></div>`).join('')}</div></div>` : ''}</section>`;
 view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => say(b.dataset.t));
 $('rev') && ($('rev').onclick = startReview);
}

// ---------- 기록 탭 ----------
function log() {
 const now = new Date(), y = now.getFullYear(), m = now.getMonth(), first = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate(), td = now.getDate();
 let cal = '일월화수목금토'.split('').map(x => `<b>${x}</b>`).join('') + '<span></span>'.repeat(first);
 for (let i = 1; i <= n; i++) { const d = dayNo(new Date(y, m, i)); cal += `<span class="${stepsOn(d) ? 'on' : ''} ${i === td ? 'today' : ''}">${i}</span>`; }
 const t = TODAY(), wd = (now.getDay() + 6) % 7, mon = t - wd;
 const thisW = [...Array(7)].map((_, i) => stepsOn(mon + i)), lastW = [...Array(7)].map((_, i) => stepsOn(mon - 7 + i));
 const mx = Math.max(goalSteps(), ...thisW, ...lastW), sum = a => a.reduce((x, y) => x + y, 0);
 const learned = Object.keys(S.know).filter(id => ITEMS[id]).length;
 view.innerHTML = `<section class="page"><h2>기록</h2><p>${m + 1}월 · 연속 ${streak()}일 · 익힌 ${CO.itemWord} ${learned}개</p>
 <div class="box"><div class="cal">${cal}</div></div>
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
 <div class="box"><h3>기록 옮기기</h3><p style="margin:0 0 10px;color:var(--mute);font-size:14px">기록은 이 기기 안에만 저장돼요. 다른 기기로 옮길 때 복사해서 붙여 넣어요.</p>
  <textarea id="data" aria-label="기록 데이터" placeholder="옮길 기록을 여기에 붙여 넣으세요"></textarea>
  <div class="row2"><button class="ghost" id="copy">내 기록 복사</button><button class="ghost" id="paste">붙여 넣은 기록 가져오기</button></div>
  <button class="ghost" id="reset">기록 모두 지우기</button><p id="msg" style="margin:8px 0 0;font-size:13px;color:var(--mute)"></p></div></section>`;
 view.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { st.goal = +b.dataset.g; save(); settings(); });
 [['sw-play', 'play'], ['sw-sound', 'sound'], ['sw-furi', 'furi'], ['sw-read', 'read']].forEach(([id, k]) => { const b = $(id); if (b) b.onclick = () => { st[k] = !st[k]; save(); b.setAttribute('aria-checked', st[k]); }; });
 $('rate').oninput = e => { st.rate = +e.target.value; save(); }; $('rate').onchange = () => say(CO.sample);
 $('alarm').onchange = e => { st.alarm = e.target.value; save(); bridge?.setAlarm?.(st.alarm); };
 $('copy').onclick = () => { const txt = JSON.stringify(S); $('data').value = txt; navigator.clipboard?.writeText(txt).then(() => $('msg').textContent = '복사했어요. 다른 기기의 같은 칸에 붙여 넣으세요.', () => $('msg').textContent = '칸에 표시했어요. 길게 눌러 복사하세요.'); };
 $('paste').onclick = () => { try { const s = load($('data').value); if (!s.know || !s.days) throw 0; S = s; S.tab = 'set'; save(); $('msg').textContent = '가져왔어요.'; } catch (e) { $('msg').textContent = '기록 형식이 맞지 않아요. 복사한 내용을 그대로 붙여 넣어 주세요.'; } };
 let armed = false;
 $('reset').onclick = () => { if (!armed) { armed = true; $('reset').textContent = '한 번 더 누르면 모두 지워져요'; return; } const keep = S.set; S = load('{}'); S.set = keep; S.tab = 'set'; save(); toast('기록을 모두 지웠어요.'); settings(); };
}

// ---------- 화면 전환 ----------
function render() {
 tabs.hidden = false; view.classList.remove('lesson');
 if (S.tab === 'lesson' || S.tab === 'play') S.tab = 'home';
 tabs.querySelectorAll('button').forEach(b => { b.removeAttribute('aria-current'); if (b.dataset.tab === S.tab) b.setAttribute('aria-current', 'page'); });
 ({ home, review, log, set: settings })[S.tab](); view.scrollTop = 0; save();
}
tabs.querySelectorAll('button').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; render(); });
try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; } catch (e) {}
window.addEventListener('popstate', () => { if (L || P) { L = P = null; render(); } });
// 안드로이드 뒤로 가기: 레슨·상황극 → 지도, 다른 탭 → 코스, 코스에서는 앱 종료
window.__appBack = () => { if (L || P) { L = P = null; S.tab = 'home'; render(); return true; } if (S.tab !== 'home') { S.tab = 'home'; render(); return true; } return false; };
window.onSpeakError = () => { if (!warned) { warned = true; toast('폰에 ' + CO.langName + ' 음성 데이터가 없어요. 설정 > 텍스트 음성 변환에서 ' + CO.langName + ' 음성을 받아 주세요.'); } };
render();
}
