/* Knowledge of Matrix app shell: router and pages. */
(function(){
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const app = $('#app');
  const esc = s => String(s==null?'':s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const results = () => JSON.parse(localStorage.getItem('km_ielts_results')||'{}');
  const saveResults = r => localStorage.setItem('km_ielts_results', JSON.stringify(r));
  const bigMark = `<svg class="bigmark" viewBox="-10 -10 220 220" aria-hidden="true"><use href="#kmGear" fill="#FF9A3D"/><circle cx="100" cy="100" r="54" fill="#3B35B8"/><text x="100" y="124" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="88" fill="#fff">π</text></svg>`;

  /* theme */
  const th = localStorage.getItem('km_theme'); if(th) document.documentElement.dataset.theme = th;
  $('#themeBtn').onclick = () => { const n = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = n; localStorage.setItem('km_theme', n); };

  function overallFor(r){
    if(!r) return null;
    const b = ['L','R','W','S'].map(k => r[k] && typeof r[k].band === 'number' ? r[k].band : null);
    if(b.some(x => x === null)) return null;
    return KMScore.overall(b);
  }

  /* ---------- pages ---------- */
  function home(){
    return `
    <section class="hero">${bigMark}
      <p class="eyebrow">Knowledge of Matrix · by Kumar Math</p>
      <h1>Your study abroad exams, done the smart way</h1>
      <p>Strategy guides and full-length, timed mock tests that feel like the real exam. Start with IELTS today; SAT and GRE are on the way.</p>
      <div class="row" style="margin-top:18px"><a class="btn hot" href="#/tests">Take a mock test</a><a class="btn alt" href="#/tips">Read the tips</a></div>
    </section>
    ${resumeCard()}
    <section class="stack"><h2>Choose your exam</h2>
      <div class="grid">
        <a class="card track" href="#/ielts"><span class="ico">🌍</span><h3>IELTS Academic</h3><p class="muted">Listening, Reading, Writing and Speaking. ${KMTests.READY.length} of ${KMTests.TOTAL} mock tests ready.</p><span class="pill good">Available now</span></a>
        <div class="card track locked"><span class="ico">🇺🇸</span><h3>SAT</h3><p class="muted">Digital SAT Reading & Writing and Math, with adaptive modules.</p><span class="pill grey">Coming soon</span></div>
        <div class="card track locked"><span class="ico">🎓</span><h3>GRE</h3><p class="muted">Verbal, Quantitative and Analytical Writing for graduate school.</p><span class="pill grey">Coming soon</span></div>
      </div></section>`;
  }
  function resumeCard(){
    if(!KMExam.pending()) return '';
    const i = KMExam.pendingInfo() || {};
    return `<section class="card row" style="justify-content:space-between;border:2px solid var(--accent-fill)"><div><b>You have a test in progress</b><p class="muted small">Mock test ${esc(i.testId)}. Timers kept running while you were away.</p></div>
      <div class="row"><button class="btn hot" id="resumeBtn" type="button">Resume</button><button class="btn alt" id="dropBtn" type="button">Discard</button></div></section>`;
  }
  function bindResume(){
    const r = $('#resumeBtn'); if(r) r.onclick = () => KMExam.resume();
    const d = $('#dropBtn'); if(d) d.onclick = () => { confirmBox('Discard the test in progress? Your answers will be lost.', 'Discard').then(ok => { if(!ok) return; KMExam.abandon(); route(); }); };
  }
  const confirmBox = (m, ok='Yes') => new Promise(res => {
    const d = document.createElement('div'); d.className = 'ex-modal';
    d.innerHTML = `<div class="box" role="dialog" aria-modal="true"><p>${esc(m)}</p><div class="row"><button class="btn alt" data-v="0" type="button">Cancel</button>${ok?`<button class="btn hot" data-v="1" type="button">${esc(ok)}</button>`:''}</div></div>`;
    document.body.appendChild(d);
    d.querySelectorAll('button').forEach(b => b.onclick = () => { d.remove(); res(b.dataset.v === '1'); });
  });
  const notice = m => confirmBox(m, '');

  function ielts(){
    const r = results(); const done = Object.keys(r).length;
    return `
    <section class="hero">${bigMark}
      <p class="eyebrow">IELTS Academic</p>
      <h1>Real exam timing. Real exam pressure. Band scores you can trust.</h1>
      <p>Every mock test follows the official format: 40 Listening questions played once, three Reading passages in 60 minutes, two Writing tasks in 60 minutes, and an 11 to 14 minute Speaking interview.</p>
      <div class="row" style="margin-top:18px"><a class="btn hot" href="#/tests">Start a mock test</a><a class="btn alt" href="#/tips/overview">How IELTS works</a></div>
    </section>
    ${resumeCard()}
    <section class="grid">
      <div class="card stat"><b>${KMTests.TOTAL}</b><span class="muted">mock tests (${KMTests.READY.length} ready now)</span></div>
      <div class="card stat"><b>2 h 40 m</b><span class="muted">Listening + Reading + Writing, no breaks</span></div>
      <div class="card stat"><b>${done}</b><span class="muted">tests you have attempted</span></div>
    </section>
    <section class="stack"><h2>Tips and tricks</h2><div class="grid">${Object.entries(KM_TIPS).map(([k,v]) =>
      `<a class="card track" href="#/tips/${k}"><span class="ico">${v.icon}</span><h3>${v.label}</h3><p class="muted small">${esc(v.intro.split('. ')[0])}.</p></a>`).join('')}</div></section>
    <section class="card callout"><b>About the questions.</b> Cambridge IELTS past papers are copyrighted, so KM does not copy them. Every question here is original, written to match the official Cambridge format, question types and difficulty, so your practice transfers directly to the real exam.</section>`;
  }

  function tips(which){
    which = KM_TIPS[which] ? which : 'overview';
    const t = KM_TIPS[which];
    const table = `<table class="band"><tr><th>Band</th><th>Listening (out of 40)</th><th>Academic Reading (out of 40)</th></tr>${
      [[9,'39–40','39–40'],[8.5,'37–38','37–38'],[8,'35–36','35–36'],[7.5,'32–34','33–34'],[7,'30–31','30–32'],[6.5,'26–29','27–29'],[6,'23–25','23–26'],[5.5,'18–22','19–22'],[5,'16–17','15–18'],[4.5,'13–15','13–14'],[4,'10–12','10–12']]
      .map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table><p class="muted small" style="margin-top:6px">The exact conversion varies slightly from test to test. KM uses this widely used guide.</p>`;
    return `
    <section class="stack"><p class="eyebrow">IELTS tips and tricks</p><h1>${t.icon} ${t.label}</h1>
      <div class="tabs" role="tablist">${Object.entries(KM_TIPS).map(([k,v])=>`<button role="tab" aria-selected="${k===which}" data-tip="${k}" type="button">${v.label}</button>`).join('')}</div>
      <p class="card">${t.intro}</p></section>
    <section class="grid two">${t.items.map((it,i)=>`<div class="card tip"><h3><span class="num">${String(i+1).padStart(2,'0')}</span>${it.h}</h3>${it.table?table:`<ul>${it.pts.map(p=>`<li>${p}</li>`).join('')}</ul>`}</div>`).join('')}</section>
    <section class="row"><a class="btn" href="#/tests">Practise with a mock test</a></section>`;
  }

  function tests(){
    const r = results();
    return `
    <section class="stack"><p class="eyebrow">IELTS Academic</p><h1>Mock tests</h1>
      <p class="muted">Take a full test (Listening, Reading and Writing back to back, then Speaking), or practise one section with real timing. Each test is ${'original Cambridge-format material'}.</p></section>
    ${resumeCard()}
    <section class="card callout small"><b>Before you start:</b> use headphones and a quiet room. Listening audio is played once by your device's voice engine, so use Chrome, Edge or Safari. Speaking uses your microphone if you allow it; nothing is uploaded.</section>
    <section class="grid">${KMTests.list().map(t => {
      const res = r[t.id]; const ov = overallFor(res);
      const line = res ? ['L','R','W','S'].map(k => `${k} ${res[k] && res[k].band!=null ? res[k].band : '–'}`).join(' · ') : '';
      return `<div class="card test-card">
        <div class="top"><span class="no">Test ${t.id}</span>${t.ready ? (ov!=null?`<span class="pill hot">Band ${ov}</span>`:res?'<span class="pill">In progress</span>':'<span class="pill good">Ready</span>') : '<span class="pill grey">Coming soon</span>'}</div>
        ${t.ready ? `<button class="btn" data-start="${t.id}" data-plan="full" type="button">Full test</button>
        <div class="secs"><button data-start="${t.id}" data-plan="L" type="button">🎧 Listening</button><button data-start="${t.id}" data-plan="R" type="button">📖 Reading</button><button data-start="${t.id}" data-plan="W" type="button">✍️ Writing</button><button data-start="${t.id}" data-plan="S" type="button">🗣️ Speaking</button></div>
        ${res?`<p class="score-line">${line} · <a href="#/result/${t.id}">Review</a></p>`:''}` : '<p class="muted small">Being written. New tests are added regularly.</p>'}
      </div>`; }).join('')}</section>`;
  }
  function bindTests(){
    $$('[data-start]').forEach(b => b.onclick = () => startDialog(+b.dataset.start, b.dataset.plan));
  }
  function startDialog(id, plan){
    if(KMExam.pending()){ notice('Finish or discard the test in progress first.'); return; }
    const NAMES = { full:'Full test (Listening → Reading → Writing → Speaking)', L:'Listening only', R:'Reading only (60 minutes)', W:'Writing only (60 minutes)', S:'Speaking only (11–14 minutes)' };
    const m = document.createElement('div'); m.className = 'ex-modal';
    m.innerHTML = `<div class="box" role="dialog" aria-modal="true"><h2>Test ${id}: ${NAMES[plan]}</h2>
      <ul><li>The timer starts as soon as the section begins and does not stop. Leaving the page does not pause it.</li>
      <li>Answers are submitted automatically when time runs out.</li>
      <li>Once a section is finished you cannot go back to it.</li>
      ${plan==='full'||plan==='L'?'<li>The Listening recording is played <b>once only</b>. Test your sound first.</li>':''}
      ${plan==='full'||plan==='S'?'<li>Speaking asks for microphone access so you can hear yourself afterwards. Recordings stay on this device.</li>':''}</ul>
      <label class="stack" style="gap:4px;margin-top:10px"><b>Candidate name</b><input id="cName" value="${esc(localStorage.getItem('km_name')||'')}" style="padding:10px;border:1px solid #bbb;border-radius:8px;font-size:16px" placeholder="Your name"></label>
      ${plan==='full'||plan==='L'?`<fieldset style="border:1px solid #ddd;border-radius:10px;margin-top:12px"><legend><b>Listening format</b></legend>
        <label><input type="radio" name="fmt" value="cd" checked> Computer-delivered: 2 minutes to check at the end</label><br>
        <label><input type="radio" name="fmt" value="paper"> Paper-based: 10 minutes to transfer answers</label></fieldset>
        <div class="row"><button class="btn alt sm" id="sndTest" type="button">🔊 Test sound</button><span class="small" id="sndMsg"></span></div>`:''}
      <div class="row"><button class="btn alt" id="cCancel" type="button">Cancel</button><button class="btn hot" id="cGo" type="button">Start the test</button></div></div>`;
    document.body.appendChild(m);
    $('#cCancel', m).onclick = () => m.remove();
    const st = $('#sndTest', m);
    if(st) st.onclick = async () => {
      if(!window.speechSynthesis){ $('#sndMsg', m).textContent = 'This browser cannot play the audio. Please use Chrome, Edge or Safari.'; return; }
      $('#sndMsg', m).textContent = 'Playing…'; await KMExam.say('This is a sound check. You should hear this voice clearly through your headphones.', {g:'f'}); $('#sndMsg', m).textContent = 'Could you hear it? Adjust your volume if needed.';
    };
    $('#cGo', m).onclick = () => {
      const name = $('#cName', m).value.trim() || 'Candidate';
      const fmt = ($('input[name=fmt]:checked', m)||{}).value || 'cd';
      m.remove();
      KMExam.start(id, plan, { name, mode: fmt }).catch(e => notice(e.message));
    };
    $('#cName', m).focus();
  }

  /* ---------- results ---------- */
  const CRIT_W = ['Task achievement / response','Coherence and cohesion','Lexical resource','Grammar range and accuracy'];
  const CRIT_S = ['Fluency and coherence','Lexical resource','Grammar range and accuracy','Pronunciation'];
  const HINT = { 9:'Fully meets the criterion; rare, minor slips only', 8:'Very good; occasional errors', 7:'Good control; some errors that do not reduce clarity', 6:'Adequate; errors are noticeable but meaning is clear', 5:'Limited; frequent errors, some strain for the reader/listener', 4:'Very limited; errors often block meaning' };
  function rubric(prefix, crits, vals){
    return `<div class="stack">${crits.map((c,i)=>`<label class="row" style="justify-content:space-between"><span>${c}</span><select data-rb="${prefix}${i}">${[9,8.5,8,7.5,7,6.5,6,5.5,5,4.5,4].map(b=>`<option value="${b}" ${String(vals&&vals[i])===String(b)?'selected':''}>${b}</option>`).join('')}</select></label>`).join('')}</div>`;
  }
  function writingAuto(txt, min){
    const w = KMScore.words(txt), paras = String(txt).split(/\n\s*\n|\n/).filter(p=>p.trim()).length;
    const link = (String(txt).match(/\b(however|therefore|moreover|furthermore|in addition|for example|for instance|as a result|consequently|in contrast|on the other hand|overall|in conclusion|although|whereas|while)\b/gi)||[]).length;
    const sents = String(txt).split(/[.!?]+/).filter(s=>s.trim().length>2).length || 1;
    const notes = [];
    notes.push(w < min ? `<span class="no">${w} words: under the ${min}-word minimum, which lowers Task Achievement.</span>` : `<span class="ok">${w} words (minimum ${min}).</span>`);
    notes.push(paras < 3 ? `<span class="no">${paras} paragraph(s): use clear paragraphs (aim for 4).</span>` : `<span class="ok">${paras} paragraphs.</span>`);
    notes.push(`${link} linking expressions; average sentence length ${Math.round(w/sents)} words.`);
    return notes.join('<br>');
  }
  async function result(id){
    let T; try{ T = await KMTests.load(id); }catch(e){ return `<p>${esc(e.message)}</p>`; }
    const r = results()[id] || {};
    const ov = overallFor(r);
    const box = (k, label) => `<div class="bandbox"><span class="muted small">${label}</span><b>${r[k] && r[k].band!=null ? r[k].band : '–'}</b><span class="small muted">${r[k] && r[k].raw!=null ? r[k].raw+' / 40' : r[k] ? (k==='W'||k==='S' ? 'self-assessed' : '') : 'not taken'}</span></div>`;
    const reviewTable = rows => `<table class="review-table"><tr><th>Q</th><th>Your answer</th><th>Correct answer</th><th></th></tr>${rows.map(x=>`<tr><td>${x.n}</td><td>${esc(Array.isArray(x.given)?x.given.join(', '):x.given)||'<span class="muted">(blank)</span>'}</td><td>${esc(x.correct)}</td><td class="${x.ok?'ok':'no'}">${x.ok?'✓':'✗'}</td></tr>`).join('')}</table>`;
    let html = `<section class="stack"><p class="eyebrow">Test ${id} results</p><h1>${ov!=null?`Overall band ${ov}`:'Your results'}</h1>
      <div class="bands">${box('L','Listening')}${box('R','Reading')}${box('W','Writing')}${box('S','Speaking')}<div class="bandbox overall"><span class="small">Overall</span><b>${ov!=null?ov:'–'}</b><span class="small">${ov!=null?'average, rounded':'complete all 4 skills'}</span></div></div></section>`;
    if(r.L) html += `<section class="card stack"><h2>🎧 Listening review: ${r.L.raw}/40 → band ${r.L.band}</h2>${reviewTable(r.L.rows)}
      <details class="trans"><summary>Show the recording script</summary>${T.listening.parts.map((p,i)=>`<h3 style="margin-top:10px">Part ${i+1}</h3>${p.script.map(l=>l.pause?`<p class="muted"><i>[${esc(l.pause)}]</i></p>`:`<p><b>${esc((p.speakers[l.s]||{}).name||l.s)}:</b> ${esc(l.t)}</p>`).join('')}`).join('')}</details></section>`;
    if(r.R) html += `<section class="card stack"><h2>📖 Reading review: ${r.R.raw}/40 → band ${r.R.band}</h2>${reviewTable(r.R.rows)}</section>`;
    if(r.W){
      html += `<section class="card stack"><h2>✍️ Writing: assess yourself</h2>
        <p class="muted">A computer cannot mark writing reliably, so compare your answer with the examiner notes and score each criterion honestly. Task 2 counts twice as much as Task 1.</p>
        <div class="grid two">
          <div class="stack"><h3>Task 1</h3><div class="callout small">${writingAuto(r.W.t1,150)}</div><details class="trans"><summary>Your answer</summary><p style="white-space:pre-wrap">${esc(r.W.t1)||'(blank)'}</p></details><details class="trans"><summary>What a band 7+ answer includes</summary><ul>${T.writing.task1.plan.map(p=>`<li>${p}</li>`).join('')}</ul></details>${rubric('w1_', CRIT_W, r.W.c1)}</div>
          <div class="stack"><h3>Task 2</h3><div class="callout small">${writingAuto(r.W.t2,250)}</div><details class="trans"><summary>Your answer</summary><p style="white-space:pre-wrap">${esc(r.W.t2)||'(blank)'}</p></details><details class="trans"><summary>What a band 7+ answer includes</summary><ul>${T.writing.task2.plan.map(p=>`<li>${p}</li>`).join('')}</ul></details>${rubric('w2_', CRIT_W, r.W.c2)}</div>
        </div>
        <details class="small"><summary>What the bands mean</summary><ul>${Object.entries(HINT).reverse().map(([b,t])=>`<li><b>${b}</b>: ${t}</li>`).join('')}</ul></details>
        <button class="btn" id="saveW" type="button">Save writing band</button></section>`;
    }
    if(r.S){
      html += `<section class="card stack"><h2>🗣️ Speaking: assess yourself</h2>
        <p class="muted">Test length: ${r.S.minutes} minutes. ${window.KM_LAST_SPEAKING_AUDIO?'Listen to your recording, then score each criterion.':'Your recording is only kept until you leave this page. Score yourself from memory or retake the speaking test.'}</p>
        ${window.KM_LAST_SPEAKING_AUDIO?`<audio controls src="${window.KM_LAST_SPEAKING_AUDIO}" style="width:100%"></audio><a class="btn alt sm" download="KM-IELTS-test${id}-speaking.webm" href="${window.KM_LAST_SPEAKING_AUDIO}">Download my recording</a>`:''}
        ${rubric('s_', CRIT_S, r.S.c)}
        <details class="small"><summary>Listen for these</summary><ul><li>Long pauses or lots of "umm" lower Fluency.</li><li>Repeating the same words (good, nice, very) lowers Lexical Resource.</li><li>Only simple sentences, or many tense errors, lower Grammar.</li><li>Words the listener cannot understand lower Pronunciation.</li></ul></details>
        <button class="btn" id="saveS" type="button">Save speaking band</button></section>`;
    }
    const missing = ['L','R','W','S'].filter(k => !r[k]);
    if(missing.length) html += `<section class="card row" style="justify-content:space-between"><span>Still to take: ${missing.map(k=>KMExam.NAMES[k]).join(', ')}</span><span class="row">${missing.map(k=>`<button class="btn sm" data-start="${id}" data-plan="${k}" type="button">${KMExam.NAMES[k]}</button>`).join('')}</span></section>`;
    html += `<section class="row"><a class="btn alt" href="#/tests">All tests</a><button class="btn alt" id="resetRes" type="button">Clear this test's results</button></section>`;
    return html;
  }
  function bindResult(id){
    const avg = a => a.reduce((x,y)=>x+y,0)/a.length;
    const read = p => [0,1,2,3].map(i => +$(`[data-rb="${p}${i}"]`).value);
    const sw = $('#saveW'); if(sw) sw.onclick = () => {
      const all = results(); const c1 = read('w1_'), c2 = read('w2_');
      const band = KMScore.roundHalf((avg(c1) + 2*avg(c2))/3);
      Object.assign(all[id].W, { c1, c2, band }); saveResults(all); route();
    };
    const ss = $('#saveS'); if(ss) ss.onclick = () => {
      const all = results(); const c = read('s_'); Object.assign(all[id].S, { c, band: KMScore.roundHalf(avg(c)) }); saveResults(all); route();
    };
    const rr = $('#resetRes'); if(rr) rr.onclick = () => { confirmBox('Delete all saved results for this test?', 'Delete').then(ok => { if(ok){ const all = results(); delete all[id]; saveResults(all); location.hash = '#/tests'; } }); };
    bindTests();
  }

  function progress(){
    const r = results(); const ids = Object.keys(r).sort((a,b)=>a-b);
    if(!ids.length) return `<section class="stack"><h1>My scores</h1><p class="card">No tests taken yet. <a href="#/tests">Take your first mock test</a> to see your bands here. Scores are saved on this device.</p></section>`;
    const row = id => { const x = r[id]; const ov = overallFor(x); return `<tr><td><a href="#/result/${id}">Test ${id}</a></td>${['L','R','W','S'].map(k=>`<td>${x[k]&&x[k].band!=null?x[k].band:'–'}</td>`).join('')}<td><b>${ov!=null?ov:'–'}</b></td></tr>`; };
    const avgOf = k => { const v = ids.map(i=>r[i][k]&&r[i][k].band).filter(x=>typeof x==='number'); return v.length ? (Math.round(v.reduce((a,b)=>a+b,0)/v.length*10)/10) : '–'; };
    return `<section class="stack"><h1>My scores</h1><p class="muted">Saved on this device only.</p></section>
      <section class="bands">${['L','R','W','S'].map(k=>`<div class="bandbox"><span class="muted small">Average ${KMExam.NAMES[k]}</span><b>${avgOf(k)}</b></div>`).join('')}</section>
      <section class="card"><table class="band"><tr><th>Test</th><th>L</th><th>R</th><th>W</th><th>S</th><th>Overall</th></tr>${ids.map(row).join('')}</table></section>`;
  }

  /* ---------- router ---------- */
  async function route(){
    const h = location.hash.replace(/^#\/?/, '').split('/');
    $$('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/' + h[0]));
    let html;
    switch(h[0]){
      case 'ielts': html = ielts(); break;
      case 'tips': html = tips(h[1]); break;
      case 'tests': html = tests(); break;
      case 'result': html = await result(+h[1]); break;
      case 'progress': html = progress(); break;
      default: html = home();
    }
    app.innerHTML = html; window.scrollTo(0,0); app.focus({preventScroll:true});
    bindResume();
    if(h[0]==='tips') $$('[data-tip]').forEach(b => b.onclick = () => location.hash = '#/tips/' + b.dataset.tip);
    if(h[0]==='tests') bindTests();
    if(h[0]==='result') bindResult(+h[1]);
    document.title = (h[0] ? h[0][0].toUpperCase()+h[0].slice(1)+' · ' : '') + 'Knowledge of Matrix · IELTS';
  }
  window.addEventListener('hashchange', route);
  route();
})();
