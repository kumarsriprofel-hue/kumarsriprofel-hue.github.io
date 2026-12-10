/* KM IELTS exam engine: locked sections, countdown timers, auto-submit, TTS listening audio, speaking recorder. */
window.KMExam = (function(){
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const FAST = /[?&]fast=1/.test(location.search); // developer preview: short waits
  const SKEY = 'km_ielts_session';
  const LET = 'ABCDEFGHIJKLMNOP';
  const MIN = 60*1000;
  const DUR = { reading: 60*MIN, writing: 60*MIN };
  let S = null;          // live session
  let T = null;          // test data
  let tick = null, warned = {};
  let root;

  /* ---------- persistence ---------- */
  const save = () => { if(S) localStorage.setItem(SKEY, JSON.stringify(S)); };
  const clear = () => { localStorage.removeItem(SKEY); S = null; };
  function storeResult(sec, data){
    const all = JSON.parse(localStorage.getItem('km_ielts_results')||'{}');
    const r = all[S.testId] || {};
    r[sec] = Object.assign({ at: Date.now() }, data);
    all[S.testId] = r;
    localStorage.setItem('km_ielts_results', JSON.stringify(all));
  }

  /* ---------- question model ---------- */
  function qNumbers(groups){
    const out = [];
    groups.forEach(g => {
      if(g.type === 'multi') g.n.forEach(n => out.push(n));
      else g.items.forEach(it => { if(it.n) out.push(it.n); });
    });
    return out;
  }
  function scoreGroups(groups, ans){
    let raw = 0; const rows = [];
    groups.forEach(g => {
      if(g.type === 'multi'){
        const key = g.n.join('-'); const chosen = ans[key] || [];
        const good = chosen.filter(c => g.a.includes(c));
        raw += Math.min(good.length, g.n.length);
        g.n.forEach((n,i) => rows.push({ n, given: chosen[i]||'', correct: g.a.join(' / ') + ' (any order)', ok: i < good.length }));
      } else g.items.forEach(it => {
        if(!it.n) return;
        const given = ans[it.n] || '';
        const ok = (g.type==='gap') ? KMScore.isRight(given, it.a) : String(given).toUpperCase() === String(it.a).toUpperCase();
        if(ok) raw++;
        rows.push({ n: it.n, given, correct: Array.isArray(it.a) ? it.a[0] : it.a, ok });
      });
    });
    return { raw, rows };
  }

  /* ---------- question rendering ---------- */
  function renderGroup(g){
    const nums = qNumbers([g]);
    const head = `<h4>Questions ${nums[0]}${nums.length>1?'–'+nums[nums.length-1]:''}</h4><p class="instr">${g.instr}</p>`;
    let body = '';
    if(g.type === 'gap'){
      const lines = g.items.map(it => {
        if(it.h) return `<p style="margin:12px 0 4px"><b>${esc(it.h)}</b></p>`;
        if(it.t) return `<p style="margin:4px 0">${it.t}</p>`;
        return `<div class="q" data-qn="${it.n}"><span class="qn">${it.n}</span><span>${it.pre||''} <input class="gapin" data-q="${it.n}" autocomplete="off" spellcheck="false" aria-label="Question ${it.n}"> ${it.post||''}</span></div>`;
      }).join('');
      body = g.title ? `<div class="formbox"><h5>${esc(g.title)}</h5>${lines}</div>` : lines;
    } else if(g.type === 'mcq'){
      body = g.items.map(it => `<div class="q" data-qn="${it.n}"><span class="qn">${it.n}</span><div><div>${it.q}</div>${
        it.opts.map((o,i)=>`<label><input type="radio" name="q${it.n}" data-q="${it.n}" value="${LET[i]}"> <b>${LET[i]}</b> ${o}</label>`).join('')}</div></div>`).join('');
    } else if(g.type === 'multi'){
      body = `<div class="q" data-qn="${g.n[0]}"><span class="qn">${g.n[0]}–${g.n[g.n.length-1]}</span><div><div>${g.q}</div>${
        g.opts.map((o,i)=>`<label><input type="checkbox" data-multi="${g.n.join('-')}" data-max="${g.n.length}" value="${LET[i]}"> <b>${LET[i]}</b> ${o}</label>`).join('')}</div></div>`;
    } else if(g.type === 'tfng' || g.type === 'ynng'){
      const o = g.type==='tfng' ? ['TRUE','FALSE','NOT GIVEN'] : ['YES','NO','NOT GIVEN'];
      body = g.items.map(it => `<div class="q" data-qn="${it.n}"><span class="qn">${it.n}</span><div><div>${it.q}</div><div class="row" style="gap:16px">${
        o.map(v=>`<label><input type="radio" name="q${it.n}" data-q="${it.n}" value="${v}"> ${v}</label>`).join('')}</div></div></div>`).join('');
    } else if(g.type === 'match'){
      const opts = g.options.some(o => o[1]) ? g.options.map(([k,t]) => `<div><b>${k}</b>&nbsp; ${t}</div>`).join('') : '';
      body = (g.optTitle?`<p style="margin:0"><b>${g.optTitle}</b></p>`:'') + (opts ? `<div class="optlist">${opts}</div>` : '') +
        g.items.map(it => `<div class="q" data-qn="${it.n}"><span class="qn">${it.n}</span><span>${it.q} <select data-q="${it.n}" aria-label="Question ${it.n}"><option value=""></option>${
          g.options.map(([k])=>`<option value="${k}">${k}</option>`).join('')}</select></span></div>`).join('');
    }
    return `<div class="qgroup">${head}${body}</div>`;
  }

  function bindAnswers(scope, ans){
    $$('[data-q]', scope).forEach(el => {
      const n = el.dataset.q, v = ans[n];
      if(el.type === 'radio') el.checked = (v === el.value);
      else if(v != null) el.value = v;
      const upd = () => {
        if(el.type === 'radio'){ if(el.checked) ans[n] = el.value; }
        else ans[n] = el.value;
        markNav(); save();
      };
      el.addEventListener('input', upd); el.addEventListener('change', upd);
      el.addEventListener('focus', () => setCur(n));
    });
    $$('[data-multi]', scope).forEach(el => {
      const key = el.dataset.multi, max = +el.dataset.max;
      el.checked = (ans[key]||[]).includes(el.value);
      el.addEventListener('change', () => {
        const boxes = $$(`[data-multi="${key}"]`, scope);
        let on = boxes.filter(b => b.checked).map(b => b.value);
        if(on.length > max){ el.checked = false; on = on.filter(v => v !== el.value); toast(`Choose only ${max} letters.`); }
        ans[key] = on.sort(); markNav(); save();
      });
    });
  }

  /* ---------- shared chrome ---------- */
  function frame({ section, subtitle, split, body, footer }){
    root.innerHTML = `
      <div class="ex-top">
        <div class="cand"><b>${esc(S.name || 'Candidate')}</b>KM IELTS · ${esc(T.title)}</div>
        <div class="mid"><span style="font-weight:700">${section}</span><div class="ex-timer" id="exTimer">--:--</div></div>
        <button id="exHelp" type="button">Help</button>
        <button id="exSubmit" class="primary" type="button">Finish section</button>
      </div>
      <div class="ex-sub">${subtitle||''}</div>
      <div class="ex-body ${split?'ex-split':'single'}" id="exBody">${body}</div>
      ${footer||''}`;
    root.className = split ? 'ex-split' : '';
    $('#exHelp').onclick = () => modal(`<h2>Help</h2><ul>
      <li>Answer every question. There is no penalty for wrong answers.</li>
      <li>Use the numbers at the bottom to jump to any question. Dark boxes are answered. Use <b>Flag</b> to mark a question for review.</li>
      <li>The section ends automatically when the timer reaches 00:00 and your answers are submitted.</li>
      <li>Once you finish a section you cannot go back to it.</li>
      ${section==='Reading'?'<li>Select words in the passage to highlight them.</li>':''}</ul>`, [['Close']]);
  }
  function footerNav(groupsByPart, partLabel){
    let html = '<div class="ex-foot" id="exFoot">';
    groupsByPart.forEach((groups, pi) => {
      html += `<div class="part"><span>${partLabel} ${pi+1}</span>${qNumbers(groups).map(n=>`<button class="nb" data-go="${n}" data-part="${pi}" type="button">${n}</button>`).join('')}</div>`;
    });
    html += `<div class="nav"><button class="flagbtn" id="flagBtn" type="button">⚑ Flag</button><button id="prevQ" type="button">◀</button><button id="nextQ" type="button">▶</button></div></div>`;
    return html;
  }
  let curQ = null, goPart = null;
  function setCur(n){
    curQ = String(n);
    $$('.q.cur', root).forEach(e => e.classList.remove('cur'));
    const el = $(`.q[data-qn="${n}"]`, root); if(el) el.classList.add('cur');
    const fb = $('#flagBtn'); if(fb) fb.classList.toggle('on', !!(S.flags||{})[curQ]);
  }
  function markNav(){
    const ans = S.ans[S.sec] || {};
    const multiDone = {};
    Object.keys(ans).forEach(k => { if(k.includes('-')){ const ns = k.split('-'); (ans[k]||[]).forEach((v,i)=>{ multiDone[ns[i]] = true; }); } });
    $$('.nb', root).forEach(b => {
      const n = b.dataset.go;
      b.classList.toggle('ans', !!(ans[n] && String(ans[n]).trim()) || !!multiDone[n]);
      b.classList.toggle('flag', !!(S.flags||{})[n]);
    });
    $$('.q', root).forEach(q => q.classList.toggle('flag', !!(S.flags||{})[q.dataset.qn]));
  }
  function bindFooter(){
    $$('.nb', root).forEach(b => b.onclick = () => go(b.dataset.go, +b.dataset.part));
    const order = $$('.nb', root).map(b => [b.dataset.go, +b.dataset.part]);
    const step = d => { const i = order.findIndex(o => o[0] === curQ); const j = Math.max(0, Math.min(order.length-1, (i<0?0:i+d))); go(order[j][0], order[j][1]); };
    $('#prevQ').onclick = () => step(-1);
    $('#nextQ').onclick = () => step(1);
    $('#flagBtn').onclick = () => { if(!curQ) return; S.flags = S.flags||{}; S.flags[curQ] = !S.flags[curQ]; save(); markNav(); setCur(curQ); };
  }
  function go(n, part){
    if(goPart && part != null) goPart(part);
    setTimeout(() => {
      let el = $(`.q[data-qn="${n}"]`, root);
      if(!el){ // inside a multi block
        el = $$('.q', root).find(q => { const t = $('.qn', q).textContent; if(!t.includes('–')) return false; const [a,b] = t.split('–').map(Number); return n>=a && n<=b; });
      }
      if(el){ el.scrollIntoView({ block:'center', behavior:'smooth' }); const inp = $('input,select', el); if(inp) inp.focus({preventScroll:true}); setCur(n); }
    }, 30);
  }

  /* ---------- timer ---------- */
  function fmt(ms){ ms = Math.max(0, ms); const s = Math.ceil(ms/1000); const m = Math.floor(s/60); return `${String(m).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`; }
  function startCountdown(deadline, onEnd, label){
    clearInterval(tick); warned = {};
    const t = () => {
      const left = deadline - Date.now();
      const el = $('#exTimer'); if(el){ el.textContent = fmt(left); el.classList.toggle('warn', left < 10*MIN && left >= 5*MIN); el.classList.toggle('crit', left < 5*MIN); }
      if(left <= 10*MIN && left > 9.9*MIN && !warned.ten && (deadline - S.startedSec) > 15*MIN){ warned.ten = 1; toast('10 minutes remaining'); }
      if(left <= 5*MIN && left > 4.9*MIN && !warned.five && (deadline - S.startedSec) > 6*MIN){ warned.five = 1; toast('5 minutes remaining'); }
      if(left <= 0){ clearInterval(tick); onEnd(); }
    };
    t(); tick = setInterval(t, 250);
  }
  function toast(msg){
    const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; d.setAttribute('role','alert');
    document.body.appendChild(d); setTimeout(() => d.remove(), 3500);
  }
  function modal(html, buttons){
    return new Promise(res => {
      const m = document.createElement('div'); m.className = 'ex-modal';
      m.innerHTML = `<div class="box" role="dialog" aria-modal="true">${html}<div class="row">${
        buttons.map(([t,cls],i)=>`<button class="btn ${cls||'alt'}" data-i="${i}" type="button">${t}</button>`).join('')}</div></div>`;
      document.body.appendChild(m);
      $$('button[data-i]', m).forEach(b => b.onclick = () => { const box = m.querySelector('.box'); const v = +b.dataset.i; m.remove(); res({ i: v, box }); });
      const first = $('button[data-i]', m); first && first.focus();
    });
  }

  /* ---------- TTS (listening audio + examiner voice) ---------- */
  const synth = window.speechSynthesis;
  let voices = [];
  function loadVoices(){ if(!synth) return; voices = synth.getVoices().filter(v => /^en[-_]/i.test(v.lang)); }
  if(synth){ loadVoices(); synth.onvoiceschanged = loadVoices; }
  const FEMALE = /female|zira|susan|hazel|libby|sonia|mia|natasha|karen|samantha|serena|kate|tessa|moira|fiona|victoria|google uk english female|aria|jenny|emma|amy|olivia/i;
  const MALE = /male|david|george|ryan|thomas|daniel|james|alex|fred|oliver|arthur|guy|brian|google uk english male|william|rishi|liam/i;
  function pickVoice(spk, idx){
    if(!voices.length) loadVoices();
    if(!voices.length) return null;
    const pref = v => (/en-GB/i.test(v.lang)?3:/en-AU|en-NZ|en-IE/i.test(v.lang)?2:1);
    let pool = voices.filter(v => spk.g==='f' ? FEMALE.test(v.name) && !/\bmale\b/i.test(v.name.replace(/female/i,'')) : spk.g==='m' ? MALE.test(v.name) && !/female/i.test(v.name) : true);
    if(!pool.length) pool = voices.slice();
    pool.sort((a,b) => pref(b)-pref(a));
    return pool[idx % pool.length];
  }
  function say(text, spk={g:'f'}, idx=0){
    return new Promise(res => {
      if(!synth){ setTimeout(res, Math.max(1500, text.split(/\s+/).length * 330)); return; }
      const parts = text.match(/[^.!?]+[.!?]*["']?\s*/g) || [text];
      let i = 0;
      const next = () => {
        if(S && S.aborted) return res();
        if(i >= parts.length) return res();
        const u = new SpeechSynthesisUtterance(parts[i++].trim());
        const v = pickVoice(spk, idx); if(v){ u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
        u.rate = FAST ? 3 : (spk.rate || 0.95);
        u.pitch = spk.pitch || (spk.g==='m' ? 0.85 : 1.08);
        u.volume = S ? (S.vol ?? 1) : 1;
        let done = false; const fin = () => { if(done) return; done = true; next(); };
        u.onend = fin; u.onerror = fin;
        const guard = setTimeout(fin, FAST ? 400 : 20000 + u.text.length * 120);
        u.onend = () => { clearTimeout(guard); fin(); };
        synth.speak(u);
      };
      next();
    });
  }
  const wait = ms => new Promise(r => setTimeout(r, FAST ? Math.min(ms, 800) : ms));

  /* recorded audio player */
  let player = null;
  function playFile(url){
    return new Promise((res, rej) => {
      if(!player){ player = new Audio(); player.preload = 'auto'; }
      player.onended = () => res(); player.onerror = () => rej(new Error('audio'));
      player.src = url; player.volume = S ? (S.vol ?? 1) : 1;
      if(FAST) player.playbackRate = 16;
      const pr = player.play(); if(pr) pr.catch(rej);
    });
  }
  async function playOr(url, fallback){
    if(S && S.aborted) return;
    if(!S.noRec){ try{ await playFile(url); return; }catch(e){ S.noRec = (e.name === 'NotAllowedError') ? false : true; if(e.name === 'NotAllowedError'){ await tapToPlay(); try{ await playFile(url); return; }catch(e2){} } } }
    await fallback();
  }
  function tapToPlay(){
    return new Promise(res => { modal('<h2>Start the audio</h2><p>Your browser needs one tap before the recording can play.</p>', [['Play recording','hot']]).then(res); });
  }

  /* ================= LISTENING ================= */
  async function runListening(){
    S.sec = 'L'; S.ans.L = S.ans.L || {}; save();
    const L = T.listening, parts = L.parts;
    let shown = 0;
    const subtitle = `<div class="audio-bar"><span class="dot" id="aDot"></span><span id="aStatus">Audio about to start</span></div>
      <label class="audio-bar">🔊 <input type="range" class="vol" id="vol" min="0" max="1" step="0.05" value="${S.vol??1}" aria-label="Volume"></label>
      <span id="partTabs" class="row" style="gap:4px;margin-left:auto">${parts.map((p,i)=>`<button class="btn sm alt" data-pt="${i}" type="button">Part ${i+1}</button>`).join('')}</span>`;
    const body = `<div class="ex-pane qs" id="lisPane"></div>`;
    frame({ section:'Listening', subtitle, split:false, body, footer: footerNav(parts.map(p=>p.groups), 'Part') });
    const pane = $('#lisPane');
    const show = i => {
      shown = i;
      pane.innerHTML = `<h3 style="margin:0 0 12px">Part ${i+1}</h3>` + parts[i].groups.map(renderGroup).join('');
      bindAnswers(pane, S.ans.L); markNav(); pane.scrollTop = 0;
      $$('[data-pt]').forEach(b => b.classList.toggle('hot', +b.dataset.pt === i));
    };
    goPart = p => { if(p !== shown) show(p); };
    $$('[data-pt]').forEach(b => b.onclick = () => show(+b.dataset.pt));
    $('#vol').oninput = e => { S.vol = +e.target.value; if(player) player.volume = S.vol; save(); };
    bindFooter(); show(S.lPart || 0);
    $('#exTimer').textContent = 'Audio';
    $('#exSubmit').onclick = async () => {
      if(!S.lAudioDone){ toast('You can finish after the recording ends.'); return; }
      const r = await modal('<h2>Finish Listening?</h2><p>You will not be able to return to this section.</p>', [['Keep checking'],['Finish section','hot']]);
      if(r.i === 1) finishListening();
    };
    const status = (t, on=true) => { $('#aStatus').textContent = t; $('#aDot').classList.toggle('off', !on); };
    // play the recording once, part by part (recorded natural voices; browser voice as fallback)
    if(!S.lAudioDone){
      const dir = `audio/t${KMTests.pad(S.testId)}/`;
      await playOr('audio/common/intro.mp3', () => say('You will hear a number of different recordings and you will have to answer questions on what you hear. There will be time for you to read the instructions and questions and you will have a chance to check your work. All the recordings will be played once only. The test is in four parts.', {g:'m'}, 0));
      for(let i = (S.lPart||0); i < parts.length; i++){
        if(S.aborted) return;
        S.lPart = i; save(); show(i);
        const p = parts[i], nums = qNumbers(p.groups);
        status(`Part ${i+1}: instructions`);
        await playOr(`${dir}p${i+1}-intro.mp3`, () => say(`Part ${i+1}. ${p.context} Before you listen, you have ${p.prep||30} seconds to look at questions ${nums[0]} to ${nums[nums.length-1]}.`, {g:'m'}, 0));
        await countdownStatus((p.prep||30)*1000, `Part ${i+1}: reading time`);
        status(`Part ${i+1}: recording playing`);
        const spk = p.speakers || {}, keys = Object.keys(spk);
        await playOr(`${dir}p${i+1}.mp3`, async () => {
          for(const line of p.script){
            if(S.aborted) return;
            if(line.pause) continue;
            const s = spk[line.s] || {g:'f'};
            await say(line.t, s, keys.indexOf(line.s) + (s.g==='m'?1:0));
          }
        });
        if(S.aborted) return;
        status(`Part ${i+1}: check your answers`, false);
        await playOr(`audio/common/end${i+1}.mp3`, () => say(`That is the end of Part ${i+1}. You now have 30 seconds to check your answers.`, {g:'m'}, 0));
        await countdownStatus(30000, `Part ${i+1}: checking time`);
      }
      const review = S.mode === 'paper' ? 10 : 2;
      await playOr(`audio/common/end-${S.mode==='paper'?'paper':'cd'}.mp3`, () => say(`That is the end of the listening test. You now have ${review} minutes to ${S.mode==='paper'?'transfer your answers to the answer sheet':'check your answers'}.`, {g:'m'}, 0));
      S.lAudioDone = true; S.lDeadline = Date.now() + review*MIN; S.startedSec = Date.now(); save();
    }
    status(S.mode==='paper' ? 'Transfer time: write answers carefully (spelling counts)' : 'Final check time', false);
    startCountdown(S.lDeadline, finishListening);
  }
  function countdownStatus(ms, label){
    return new Promise(res => {
      const end = Date.now() + (FAST ? Math.min(ms, 800) : ms);
      const iv = setInterval(() => {
        const left = end - Date.now();
        const el = $('#exTimer'); if(el) el.textContent = fmt(left);
        const st = $('#aStatus'); if(st) st.textContent = `${label}: ${Math.ceil(left/1000)}s`;
        if(left <= 0 || (S && S.aborted)){ clearInterval(iv); if(el) el.textContent = 'Audio'; res(); }
      }, 200);
    });
  }
  function finishListening(){
    clearInterval(tick); if(synth) synth.cancel(); if(player) player.pause();
    const groups = T.listening.parts.flatMap(p => p.groups);
    const { raw, rows } = scoreGroups(groups, S.ans.L);
    storeResult('L', { raw, band: KMScore.listening(raw), rows, ans: S.ans.L });
    nextSection();
  }

  /* ================= READING ================= */
  function runReading(){
    S.sec = 'R'; S.ans.R = S.ans.R || {};
    if(!S.rDeadline){ S.rDeadline = Date.now() + (FAST?3*MIN:DUR.reading); S.startedSec = Date.now(); }
    save();
    const P = T.reading.passages;
    const subtitle = `<span><b>Reading</b>: three passages, 40 questions, 60 minutes. Transfer time is NOT given.</span>
      <span class="row" style="gap:4px;margin-left:auto">${P.map((p,i)=>`<button class="btn sm alt" data-pt="${i}" type="button">Passage ${i+1}</button>`).join('')}</span>`;
    const body = `<div class="ex-pane passage" id="pPane"></div><div class="ex-pane qs" id="qPane"></div>`;
    frame({ section:'Reading', subtitle, split:true, body, footer: footerNav(P.map(p=>p.groups), 'Passage') });
    let shown = -1;
    const show = i => {
      shown = i; S.rPart = i; save();
      const p = P[i];
      $('#pPane').innerHTML = `<p style="font-family:Arial;font-size:14px;color:#555;margin:0 0 6px">READING PASSAGE ${i+1}: You should spend about 20 minutes on Questions ${qNumbers(p.groups)[0]}–${qNumbers(p.groups).slice(-1)[0]}.</p><h2>${esc(p.title)}</h2>${p.sub?`<p><i>${p.sub}</i></p>`:''}` +
        p.paras.map((t,j) => `<p>${p.labels?`<span class="plabel">${LET[j]}</span>`:''}${t}</p>`).join('');
      if(S.hl && S.hl[i]) $('#pPane').innerHTML = S.hl[i];
      $('#qPane').innerHTML = p.groups.map(renderGroup).join('');
      bindAnswers($('#qPane'), S.ans.R); markNav();
      $('#pPane').scrollTop = 0; $('#qPane').scrollTop = 0;
      $$('[data-pt]').forEach(b => b.classList.toggle('hot', +b.dataset.pt === i));
    };
    goPart = p => { if(p !== shown) show(p); };
    $$('[data-pt]').forEach(b => b.onclick = () => show(+b.dataset.pt));
    // highlighter
    $('#pPane').addEventListener('mouseup', () => {
      const sel = getSelection(); if(!sel.rangeCount || sel.isCollapsed) return;
      const r = sel.getRangeAt(0); if(!$('#pPane').contains(r.commonAncestorContainer)) return;
      try{ const m = document.createElement('mark'); r.surroundContents(m); sel.removeAllRanges(); S.hl = S.hl||{}; S.hl[shown] = $('#pPane').innerHTML; save(); }catch(e){}
    });
    $('#pPane').addEventListener('dblclick', e => { if(e.target.tagName==='MARK'){ e.target.replaceWith(...e.target.childNodes); S.hl[shown] = $('#pPane').innerHTML; save(); } });
    bindFooter(); show(S.rPart || 0);
    $('#exSubmit').onclick = async () => {
      const left = qNumbers(P.flatMap(p=>p.groups)).filter(n => !$(`.nb[data-go="${n}"]`).classList.contains('ans')).length;
      const r = await modal(`<h2>Finish Reading?</h2><p>${left ? `<b>${left} question${left>1?'s are':' is'} unanswered.</b> ` : ''}You will not be able to return to this section.</p>`, [['Keep working'],['Finish section','hot']]);
      if(r.i === 1) finishReading();
    };
    startCountdown(S.rDeadline, finishReading);
  }
  function finishReading(){
    clearInterval(tick);
    const { raw, rows } = scoreGroups(T.reading.passages.flatMap(p=>p.groups), S.ans.R);
    storeResult('R', { raw, band: KMScore.reading(raw), rows, ans: S.ans.R });
    nextSection();
  }

  /* ================= WRITING ================= */
  function runWriting(){
    S.sec = 'W'; S.ans.W = S.ans.W || { t1:'', t2:'' };
    if(!S.wDeadline){ S.wDeadline = Date.now() + (FAST?3*MIN:DUR.writing); S.startedSec = Date.now(); }
    save();
    const W = T.writing;
    const subtitle = `<span><b>Writing</b>: two tasks, 60 minutes. Spend about 20 minutes on Task 1 and 40 minutes on Task 2 (Task 2 is worth twice as much).</span>
      <span class="row" style="gap:4px;margin-left:auto"><button class="btn sm alt" data-pt="0" type="button">Task 1</button><button class="btn sm alt" data-pt="1" type="button">Task 2</button></span>`;
    const body = `<div class="ex-pane passage" id="wPrompt" style="font-family:Arial;font-size:16px"></div><div class="ex-pane" id="wEdit"></div>`;
    frame({ section:'Writing', subtitle, split:true, body, footer:'' });
    const show = i => {
      S.wPart = i; save();
      const t = i===0 ? W.task1 : W.task2, key = i===0 ? 't1' : 't2', min = i===0 ? 150 : 250;
      $('#wPrompt').innerHTML = `<h3 style="margin:0 0 8px">WRITING TASK ${i+1}</h3><p><i>You should spend about ${i===0?20:40} minutes on this task.</i></p>
        <div class="wtask"><div class="prompt">${t.prompt}</div>${t.chart?`<div class="chart">${KMChart(t.chart)}</div>`:''}<p>Write at least ${min} words.</p></div>`;
      $('#wEdit').innerHTML = `<div class="wtask"><textarea id="wText" spellcheck="false" autocorrect="off" autocapitalize="off" aria-label="Your answer for Task ${i+1}"></textarea><div class="wc" id="wc"></div></div>`;
      const ta = $('#wText'); ta.value = S.ans.W[key] || '';
      const wc = () => { const n = KMScore.words(ta.value); const el = $('#wc'); el.textContent = `Word count: ${n}` + (n < min ? `  (minimum ${min})` : ''); el.classList.toggle('low', n < min); };
      ta.oninput = () => { S.ans.W[key] = ta.value; wc(); save(); };
      ta.addEventListener('paste', e => { e.preventDefault(); toast('Pasting is disabled in the exam.'); });
      wc(); ta.focus();
      $$('[data-pt]').forEach(b => b.classList.toggle('hot', +b.dataset.pt === i));
    };
    $$('[data-pt]').forEach(b => b.onclick = () => show(+b.dataset.pt));
    show(S.wPart || 0);
    $('#exSubmit').onclick = async () => {
      const r = await modal('<h2>Finish Writing?</h2><p>You will not be able to change your answers after this.</p>', [['Keep writing'],['Finish section','hot']]);
      if(r.i === 1) finishWriting();
    };
    startCountdown(S.wDeadline, finishWriting);
  }
  function finishWriting(){
    clearInterval(tick);
    storeResult('W', { t1: S.ans.W.t1, t2: S.ans.W.t2, words1: KMScore.words(S.ans.W.t1), words2: KMScore.words(S.ans.W.t2) });
    nextSection();
  }

  /* ================= SPEAKING ================= */
  let rec = null, chunks = [];
  async function runSpeaking(){
    S.sec = 'S'; save();
    const SP = T.speaking;
    frame({ section:'Speaking', subtitle:'<span><b>Speaking</b>: 11–14 minutes, three parts. The examiner speaks through your device. Answer aloud. Your voice is recorded on this device only, so you can listen back and assess yourself.</span><span id="recState" style="margin-left:auto"></span>', split:false, body:'<div class="ex-pane"><div class="spk" id="spk"></div></div>' });
    $('#exHelp').style.display = 'none';
    $('#exSubmit').textContent = 'End test';
    $('#exSubmit').onclick = async () => { const r = await modal('<h2>End the speaking test?</h2>', [['Continue'],['End now','hot']]); if(r.i===1){ S.spkStop = true; } };
    const box = $('#spk');
    // mic
    try{
      const stream = await navigator.mediaDevices.getUserMedia({ audio:true });
      chunks = []; rec = new MediaRecorder(stream); rec.ondataavailable = e => chunks.push(e.data); rec.start();
      $('#recState').innerHTML = '<span class="rec">Recording</span>';
    }catch(e){ $('#recState').textContent = 'Microphone not available: practise aloud anyway.'; rec = null; }
    const ex = { g: SP.examiner || 'f', rate: 0.92 };
    const ask = async (q, secs, label) => {
      if(S.spkStop) return;
      box.innerHTML = `<p class="eyebrow" style="color:#4F46E5">${label}</p><div class="qbig">${esc(q)}</div><div class="ring" id="ring"></div><button class="btn" id="nextBtn" type="button">I have finished answering ▶</button>`;
      $('#exTimer').textContent = label.split(':')[0];
      await say(q, ex, 0);
      await answerWindow(secs);
    };
    const answerWindow = secs => new Promise(res => {
      const end = Date.now() + (FAST?1500:secs*1000);
      const iv = setInterval(() => { const l = end-Date.now(); const r = $('#ring'); if(r) r.textContent = fmt(l); if(l<=0 || S.spkStop){ clearInterval(iv); res(); } }, 200);
      const nb = $('#nextBtn'); if(nb) nb.onclick = () => { clearInterval(iv); res(); };
    });
    const startAt = Date.now();
    box.innerHTML = `<div class="qbig">The examiner will begin now.</div>`;
    await say("Good morning. My name is Ms Rahman and I'll be your examiner today. This speaking test is being recorded. Could you tell me your full name, please?", ex, 0);
    await answerWindow(8);
    // Part 1
    for(const [i,q] of SP.part1.entries()) await ask(q, 30, `Part 1: question ${i+1} of ${SP.part1.length}`);
    // Part 2
    if(!S.spkStop){
      const c = SP.part2;
      box.innerHTML = `<p class="eyebrow" style="color:#4F46E5">Part 2: long turn</p><div class="cue"><b>${esc(c.topic)}</b><p style="margin:8px 0 0">You should say:</p><ul>${c.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul><p>${esc(c.last)}</p></div>
        <div class="ring" id="ring"></div><p id="p2msg"><b>Preparation: 1 minute.</b> Make notes below.</p><textarea id="notes" placeholder="Your notes (not assessed)"></textarea>`;
      await say("Now, I'm going to give you a topic and I'd like you to talk about it for one to two minutes. Before you talk, you'll have one minute to think about what you're going to say. You can make some notes if you wish.", ex, 0);
      await answerWindow(60);
      if(!S.spkStop){
        await say("All right? Remember you have one to two minutes for this, so don't worry if I stop you. I'll tell you when the time is up. Can you start speaking now, please?", ex, 0);
        $('#p2msg').innerHTML = '<b>Speak now for up to 2 minutes.</b> <button class="btn sm" id="nextBtn" type="button">I have finished ▶</button>';
        await answerWindow(120);
        await say("Thank you.", ex, 0);
        for(const q of (c.follow||[])) await ask(q, 20, 'Part 2: rounding-off question');
      }
    }
    // Part 3
    if(!S.spkStop) await say(`We've been talking about ${SP.part3topic || 'this topic'}, and I'd like to discuss with you one or two more general questions related to this.`, ex, 0);
    for(const [i,q] of SP.part3.entries()) await ask(q, 50, `Part 3: question ${i+1} of ${SP.part3.length}`);
    if(!S.spkStop) await say("Thank you. That is the end of the speaking test.", ex, 0);
    const mins = (Date.now()-startAt)/MIN;
    let url = null;
    if(rec){ await new Promise(r => { rec.onstop = r; rec.stop(); }); rec.stream.getTracks().forEach(t=>t.stop()); url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })); }
    window.KM_LAST_SPEAKING_AUDIO = url;
    storeResult('S', { minutes: Math.round(mins*10)/10, recorded: !!url });
    nextSection();
  }

  /* ================= flow ================= */
  const ORDER = { full:['L','R','W','S'], lrw:['L','R','W'], L:['L'], R:['R'], W:['W'], S:['S'] };
  const NAMES = { L:'Listening', R:'Reading', W:'Writing', S:'Speaking' };
  async function nextSection(){
    S.step++; save();
    const seq = ORDER[S.plan];
    if(S.step >= seq.length) return end();
    const nxt = seq[S.step];
    clearInterval(tick);
    root.innerHTML = `<div class="ex-top"><div class="cand"><b>${esc(S.name)}</b>KM IELTS · ${esc(T.title)}</div><div class="mid"><span style="font-weight:700">Section complete</span></div></div>
      <div class="ex-body single"><div class="ex-pane"><div class="spk">
        <div class="qbig">${NAMES[seq[S.step-1]]} has been submitted.</div>
        <p>Next section: <b>${NAMES[nxt]}</b> ${nxt==='R'?'(60 minutes, 40 questions)':nxt==='W'?'(60 minutes, 2 tasks)':nxt==='S'?'(11–14 minutes, face-to-face style with a recorded examiner)':''}.</p>
        ${nxt==='S'?'<p>In the real exam, Speaking is often on a different day. You can take it now or come back later from the test page.</p>':'<p>In the real exam the Listening, Reading and Writing tests are taken one after another with no break.</p>'}
        <div class="row" style="justify-content:center"><button class="btn hot" id="goNext" type="button">Start ${NAMES[nxt]}</button>${nxt==='S'?'<button class="btn alt" id="later" type="button">Do Speaking later</button>':''}</div>
      </div></div></div>`;
    $('#goNext').onclick = () => runSection(nxt);
    const l = $('#later'); if(l) l.onclick = end;
  }
  function runSection(x){ return ({ L:runListening, R:runReading, W:runWriting, S:runSpeaking })[x](); }
  function end(){
    const id = S.testId; clearInterval(tick); if(synth) synth.cancel();
    clear(); exitUI(); location.hash = `#/result/${id}`;
  }
  function exitUI(){
    window.onbeforeunload = null;
    document.body.classList.remove('in-exam'); root.hidden = true; root.innerHTML = '';
  }

  async function start(testId, plan, opts={}){
    T = await KMTests.load(testId);
    root = $('#exam');
    S = { testId, plan, step:0, ans:{}, flags:{}, name: opts.name || localStorage.getItem('km_name') || 'Candidate', mode: opts.mode || 'cd', vol:1 };
    if(opts.name) localStorage.setItem('km_name', opts.name);
    save(); enterUI(); runSection(ORDER[plan][0]);
  }
  async function resume(){
    const raw = localStorage.getItem(SKEY); if(!raw) return false;
    S = JSON.parse(raw); T = await KMTests.load(S.testId); root = $('#exam');
    enterUI();
    const sec = ORDER[S.plan][S.step];
    if(sec === 'L' && !S.lAudioDone){ S.lAudioDone = false; toast('Recording restarts from the beginning of the current part.'); }
    if(sec === 'S'){ S.spkStop = false; }
    runSection(sec); return true;
  }
  function abandon(){ if(S) S.aborted = true; if(synth) synth.cancel(); if(player) player.pause(); clearInterval(tick); clear(); exitUI(); }
  function enterUI(){
    document.body.classList.add('in-exam'); root.hidden = false;
    window.onbeforeunload = e => { e.preventDefault(); e.returnValue = ''; };
  }
  const pending = () => !!localStorage.getItem(SKEY);
  const pendingInfo = () => { try{ return JSON.parse(localStorage.getItem(SKEY)); }catch(e){ return null; } };
  return { start, resume, abandon, pending, pendingInfo, renderGroup, qNumbers, scoreGroups, say, voicesReady: () => !!(synth), NAMES };
})();

/* Simple SVG chart renderer for Writing Task 1. spec: {type:'bar'|'line'|'pie'|'table', title, xLabels, series:[{name,data}], unit, yMax} */
window.KMChart = function(c){
  const W = 620, H = 360, L = 60, R = 150, TOP = 40, B = 50;
  const cols = ['#1E2062','#FF7A1A','#4F46E5','#16a34a','#b91c1c','#7C5CFF'];
  const e = s => String(s).replace(/[&<>]/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[x]));
  if(c.type === 'table'){
    return `<p style="font-weight:700;text-align:center;margin:6px 0">${e(c.title)}</p><table class="band" style="background:#fff;color:#111"><tr><th></th>${c.xLabels.map(x=>`<th>${e(x)}</th>`).join('')}</tr>${
      c.series.map(s=>`<tr><th style="text-align:left">${e(s.name)}</th>${s.data.map(d=>`<td>${e(d)}</td>`).join('')}</tr>`).join('')}</table>${c.note?`<p style="font-size:13px">${e(c.note)}</p>`:''}`;
  }
  if(c.type === 'pie'){
    // multiple pies side by side: series = [{name, data}] with xLabels as categories
    const n = c.series.length, w = 300*n, h = 300;
    let svg = `<svg viewBox="0 0 ${w} ${h+40+c.xLabels.length*0}" role="img" aria-label="${e(c.title)}"><text x="${w/2}" y="22" text-anchor="middle" font-weight="700" font-size="15">${e(c.title)}</text>`;
    c.series.forEach((s, si) => {
      const cx = 150 + si*300, cy = 160, r = 100; let a0 = -Math.PI/2; const tot = s.data.reduce((a,b)=>a+b,0);
      s.data.forEach((v, i) => {
        const a1 = a0 + v/tot*2*Math.PI, large = (a1-a0) > Math.PI ? 1 : 0;
        svg += `<path d="M${cx},${cy} L${cx+r*Math.cos(a0)},${cy+r*Math.sin(a0)} A${r},${r} 0 ${large} 1 ${cx+r*Math.cos(a1)},${cy+r*Math.sin(a1)} Z" fill="${cols[i%cols.length]}" stroke="#fff" stroke-width="2"/>`;
        const am = (a0+a1)/2; svg += `<text x="${cx+(r*0.68)*Math.cos(am)}" y="${cy+(r*0.68)*Math.sin(am)+4}" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">${v}%</text>`;
        a0 = a1;
      });
      svg += `<text x="${cx}" y="${cy+125}" text-anchor="middle" font-size="14" font-weight="700">${e(s.name)}</text>`;
    });
    svg += `</svg><div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;font-size:13px">${c.xLabels.map((x,i)=>`<span><span style="display:inline-block;width:12px;height:12px;background:${cols[i%cols.length]};margin-right:4px"></span>${e(x)}</span>`).join('')}</div>`;
    return svg;
  }
  const all = c.series.flatMap(s => s.data); const max = c.yMax || Math.ceil(Math.max(...all)*1.1/10)*10 || 10;
  const pw = W-L-R, ph = H-TOP-B, nx = c.xLabels.length;
  const y = v => TOP + ph - v/max*ph;
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${e(c.title)}" font-family="Arial" font-size="12"><text x="${W/2-40}" y="20" text-anchor="middle" font-weight="700" font-size="14">${e(c.title)}</text>`;
  for(let i=0;i<=5;i++){ const v = max/5*i, yy = y(v); svg += `<line x1="${L}" x2="${L+pw}" y1="${yy}" y2="${yy}" stroke="#ddd"/><text x="${L-6}" y="${yy+4}" text-anchor="end">${Math.round(v*10)/10}</text>`; }
  if(c.unit) svg += `<text x="14" y="${TOP+ph/2}" transform="rotate(-90 14 ${TOP+ph/2})" text-anchor="middle">${e(c.unit)}</text>`;
  if(c.type === 'bar'){
    const gw = pw/nx, bw = Math.min(28, (gw-10)/c.series.length);
    c.xLabels.forEach((x, i) => {
      c.series.forEach((s, si) => { const v = s.data[i]; const bx = L + i*gw + (gw - bw*c.series.length)/2 + si*bw; svg += `<rect x="${bx}" y="${y(v)}" width="${bw-2}" height="${TOP+ph-y(v)}" fill="${cols[si%cols.length]}"/>`; });
      svg += `<text x="${L+i*gw+gw/2}" y="${TOP+ph+18}" text-anchor="middle">${e(x)}</text>`;
    });
  } else {
    const gx = i => L + (nx===1?pw/2:i*pw/(nx-1));
    c.xLabels.forEach((x,i) => svg += `<text x="${gx(i)}" y="${TOP+ph+18}" text-anchor="middle">${e(x)}</text>`);
    c.series.forEach((s, si) => {
      svg += `<polyline fill="none" stroke="${cols[si%cols.length]}" stroke-width="2.5" points="${s.data.map((v,i)=>`${gx(i)},${y(v)}`).join(' ')}"/>`;
      s.data.forEach((v,i) => svg += `<circle cx="${gx(i)}" cy="${y(v)}" r="3.5" fill="${cols[si%cols.length]}"/>`);
    });
  }
  if(c.xTitle) svg += `<text x="${L+pw/2}" y="${H-8}" text-anchor="middle">${e(c.xTitle)}</text>`;
  c.series.forEach((s, si) => svg += `<rect x="${L+pw+14}" y="${TOP+si*22}" width="12" height="12" fill="${cols[si%cols.length]}"/><text x="${L+pw+32}" y="${TOP+si*22+10}">${e(s.name)}</text>`);
  return svg + '</svg>';
};
