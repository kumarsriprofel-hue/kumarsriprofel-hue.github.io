/* Vehicle Counter: YOLOv8n (ONNX Runtime Web) + IoU tracker + counting line + heat map.
   Browser port of the Colab notebook "Vehicle Detection - YOLOv8n". Everything runs locally. */
(() => {
  'use strict';

  // ---------------- Settings (same as the notebook) ----------------
  const VEHICLES = { 2: 'car', 3: 'motorcycle', 5: 'bus', 7: 'truck' }; // COCO ids
  const NAMES = ['car', 'motorcycle', 'bus', 'truck'];
  const COLORS = { car: '#e69f00', motorcycle: '#009e73', bus: '#56b4e9', truck: '#d55e00' };
  const IMG = 640;
  const NMS_IOU = 0.5;
  const LOW_CONF = 0.1;      // ByteTrack-style second pass
  const MATCH_IOU = 0.2;
  const GRID_W = 80;
  // -----------------------------------------------------------------

  const $ = id => document.getElementById(id);
  const video = $('video'), stage = $('stage'), ctx = stage.getContext('2d');
  const statusEl = $('status');
  const prep = document.createElement('canvas'); prep.width = prep.height = IMG;
  const pctx = prep.getContext('2d', { willReadFrequently: true });
  $('yr').textContent = new Date().getFullYear();

  let session = null, inputName = 'images', outputName = 'output0';
  let videoURL = null, running = false, stopReq = false;
  let st = null; // analysis state

  const setStatus = (msg, cls = '') => { $('statusTxt').textContent = msg; statusEl.className = 'status ' + cls; };

  // ---------------- UI setup ----------------
  $('classList').innerHTML = NAMES.map(n =>
    `<li><span><i class="sw" data-c="${n}"></i>${n}</span><span class="bar"><i id="bar-${n}" data-c="${n}"></i></span><b id="cnt-${n}">0</b></li>`).join('');
  document.querySelectorAll('[data-c]').forEach(el => { el.style.background = COLORS[el.dataset.c]; }); // CSSOM is CSP-safe
  $('heatClass').innerHTML = '<option value="all">All vehicles</option>' + NAMES.map(n => `<option value="${n}">${n}</option>`).join('');
  $('checkBody').innerHTML = NAMES.map(n =>
    `<tr><td>${n}</td><td><input type="number" min="0" step="1" id="gt-${n}" aria-label="Actual ${n} count"></td><td id="pr-${n}">0</td><td id="er-${n}">–</td><td id="ac-${n}">–</td></tr>`).join('');

  const lineFrac = () => $('line').value / 100;
  const conf = () => $('conf').value / 100;
  $('line').addEventListener('input', () => { $('lineOut').textContent = $('line').value + '%'; if (!running) redraw(); });
  $('conf').addEventListener('input', () => { $('confOut').textContent = conf().toFixed(2); });
  stage.addEventListener('click', e => {
    const r = stage.getBoundingClientRect();
    const v = Math.round(Math.min(95, Math.max(5, (e.clientY - r.top) / r.height * 100)));
    $('line').value = v; $('lineOut').textContent = v + '%';
    if (!running) redraw();
  });

  // ---------------- Model ----------------
  // Decompressed sizes of the two big downloads (servers may gzip, so Content-Length is not reliable).
  const MODEL = { url: 'model/yolov8n.onnx', bytes: 6477649 };
  const WASM = { url: 'vendor/ort-wasm-simd-threaded.wasm', bytes: 11246032 };

  async function fetchProgress(file, onBytes) {
    const res = await fetch(file.url);
    if (!res.ok) throw new Error(`${file.url}: HTTP ${res.status}`);
    if (!res.body) { const b = await res.arrayBuffer(); onBytes(b.byteLength); return b; }
    const reader = res.body.getReader(), parts = []; let got = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value); got += value.length; onBytes(value.length);
    }
    const out = new Uint8Array(got); let o = 0;
    for (const p of parts) { out.set(p, o); o += p.length; }
    return out.buffer;
  }

  async function loadModel() {
    try {
      const total = MODEL.bytes + WASM.bytes, mb = b => (b / 1048576).toFixed(1);
      let loaded = 0;
      const tick = n => {
        loaded += n;
        const pct = Math.min(100, Math.round(loaded / total * 100));
        $('loadBar').style.width = pct + '%'; $('load').setAttribute('aria-valuenow', pct);
        setStatus(`Downloading the YOLOv8n model… ${mb(Math.min(loaded, total))} of ${mb(total)} MB (${pct}%)`);
      };
      tick(0);
      const [wasmBuf, modelBuf] = await Promise.all([fetchProgress(WASM, tick), fetchProgress(MODEL, tick)]);
      $('loadBar').style.width = '100%';
      setStatus('Starting the model…');
      ort.env.wasm.wasmPaths = new URL('vendor/', location.href).href;
      ort.env.wasm.wasmBinary = wasmBuf;
      ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
      session = await ort.InferenceSession.create(new Uint8Array(modelBuf), { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
      $('load').hidden = true;
      inputName = session.inputNames[0]; outputName = session.outputNames[0];
      // warm-up
      await session.run({ [inputName]: new ort.Tensor('float32', new Float32Array(3 * IMG * IMG), [1, 3, IMG, IMG]) });
      setStatus(videoURL ? 'Model ready. Press Start counting.' : 'Model ready. Load a traffic video to begin.', 'ok');
      updateButtons();
    } catch (err) {
      console.error(err);
      $('load').hidden = true;
      setStatus('Could not load the model: ' + err.message + '. Check your connection and reload the page.', 'err');
    }
  }

  // letterbox frame -> CHW float tensor
  function preprocess(src, w, h) {
    const r = Math.min(IMG / w, IMG / h);
    const nw = Math.round(w * r), nh = Math.round(h * r);
    const dx = (IMG - nw) / 2, dy = (IMG - nh) / 2;
    pctx.fillStyle = 'rgb(114,114,114)'; pctx.fillRect(0, 0, IMG, IMG);
    pctx.drawImage(src, dx, dy, nw, nh);
    const px = pctx.getImageData(0, 0, IMG, IMG).data;
    const n = IMG * IMG, out = new Float32Array(3 * n);
    for (let i = 0, j = 0; i < n; i++, j += 4) {
      out[i] = px[j] / 255; out[i + n] = px[j + 1] / 255; out[i + 2 * n] = px[j + 2] / 255;
    }
    return { tensor: new ort.Tensor('float32', out, [1, 3, IMG, IMG]), r, dx, dy };
  }

  const iou = (a, b) => {
    const x1 = Math.max(a[0], b[0]), y1 = Math.max(a[1], b[1]), x2 = Math.min(a[2], b[2]), y2 = Math.min(a[3], b[3]);
    const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
    const u = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - inter;
    return u > 0 ? inter / u : 0;
  };

  async function detect(src, w, h) {
    const { tensor, r, dx, dy } = preprocess(src, w, h);
    const out = (await session.run({ [inputName]: tensor }))[outputName];
    const d = out.data, N = out.dims[2]; // [1, 84, 8400]
    const cand = [];
    for (let i = 0; i < N; i++) {
      let best = 0, bc = -1;
      for (const c of [2, 3, 5, 7]) { const s = d[(4 + c) * N + i]; if (s > best) { best = s; bc = c; } }
      if (best < LOW_CONF) continue;
      const cx = d[i], cy = d[N + i], bw = d[2 * N + i], bh = d[3 * N + i];
      const x1 = Math.max(0, (cx - bw / 2 - dx) / r), y1 = Math.max(0, (cy - bh / 2 - dy) / r);
      const x2 = Math.min(w, (cx + bw / 2 - dx) / r), y2 = Math.min(h, (cy + bh / 2 - dy) / r);
      cand.push({ box: [x1, y1, x2, y2], score: best, cls: VEHICLES[bc] });
    }
    // class-aware NMS
    cand.sort((a, b) => b.score - a.score);
    const keep = [];
    for (const c of cand) {
      if (keep.every(k => k.cls !== c.cls || iou(k.box, c.box) < NMS_IOU)) keep.push(c);
      if (keep.length >= 300) break;
    }
    return keep;
  }

  // ---------------- Tracker (ByteTrack-style, IoU + constant velocity) ----------------
  function greedyMatch(tracks, dets) {
    const pairs = [];
    tracks.forEach((t, ti) => dets.forEach((dd, di) => { const v = iou(t.pred, dd.box); if (v >= MATCH_IOU) pairs.push([v, ti, di]); }));
    pairs.sort((a, b) => b[0] - a[0]);
    const mt = new Set(), md = new Set(), m = [];
    for (const [, ti, di] of pairs) { if (mt.has(ti) || md.has(di)) continue; mt.add(ti); md.add(di); m.push([ti, di]); }
    return { m, ut: tracks.map((_, i) => i).filter(i => !mt.has(i)), ud: dets.map((_, i) => i).filter(i => !md.has(i)) };
  }

  function trackStep(dets, lineY) {
    const thr = conf();
    for (const t of st.tracks) {
      t.pred = [t.box[0] + t.vx, t.box[1] + t.vy, t.box[2] + t.vx, t.box[3] + t.vy];
    }
    const high = dets.filter(d => d.score >= thr), low = dets.filter(d => d.score < thr);
    const a = greedyMatch(st.tracks, high);
    const rest = a.ut.map(i => st.tracks[i]);
    const b = greedyMatch(rest, low);
    const update = (t, dd) => {
      const ocx = (t.box[0] + t.box[2]) / 2, ocy = (t.box[1] + t.box[3]) / 2;
      const ncx = (dd.box[0] + dd.box[2]) / 2, ncy = (dd.box[1] + dd.box[3]) / 2;
      const gap = t.lost + 1;
      t.vx = 0.6 * t.vx + 0.4 * (ncx - ocx) / gap; t.vy = 0.6 * t.vy + 0.4 * (ncy - ocy) / gap;
      t.box = dd.box; t.lost = 0; t.score = dd.score; t.hits++;
      t.votes[dd.cls] = (t.votes[dd.cls] || 0) + dd.score;
      t.cls = Object.entries(t.votes).sort((x, y) => y[1] - x[1])[0][0];
      // counting: centre crosses the line (either direction), counted once
      if (!t.counted) {
        if (ocy < lineY && lineY <= ncy) countIt(t, 'down');
        else if (ncy < lineY && lineY <= ocy) countIt(t, 'up');
      }
    };
    a.m.forEach(([ti, di]) => update(st.tracks[ti], high[di]));
    b.m.forEach(([ri, di]) => update(rest[ri], low[di]));
    const matched = new Set([...a.m.map(([ti]) => st.tracks[ti]), ...b.m.map(([ri]) => rest[ri])]);
    for (const t of st.tracks) if (!matched.has(t)) { t.lost++; t.box = t.pred; }
    a.ud.forEach(di => {
      const dd = high[di];
      st.tracks.push({ id: ++st.nextId, box: dd.box, pred: dd.box, vx: 0, vy: 0, lost: 0, hits: 1, score: dd.score,
        cls: dd.cls, votes: { [dd.cls]: dd.score }, counted: false });
    });
    const maxLost = Math.max(3, Math.round(st.rate * 1.2));
    st.tracks = st.tracks.filter(t => t.lost <= maxLost);
  }

  function countIt(t, dir) {
    t.counted = true;
    st.counts[t.cls]++; st.dir[dir]++;
    st.events.push({ time: video.currentTime, id: t.id, cls: t.cls, dir });
  }

  // ---------------- Drawing ----------------
  function drawOverlay(lineY) {
    const W = stage.width, H = stage.height, s = Math.max(1, W / 1000);
    ctx.lineWidth = 2 * s; ctx.font = `600 ${Math.round(13 * s)}px "Space Grotesk",system-ui,sans-serif`;
    let inFrame = 0;
    if (st) for (const t of st.tracks) {
      if (t.lost) continue;
      inFrame++;
      const [x1, y1, x2, y2] = t.box, col = t.counted ? '#3ddc84' : '#ffa000';
      ctx.strokeStyle = col; ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
      const label = `${t.cls} #${t.id}`, tw = ctx.measureText(label).width + 8 * s, th = 17 * s;
      const ly = Math.max(th, y1);
      ctx.fillStyle = col; ctx.fillRect(x1 - s, ly - th, tw, th);
      ctx.fillStyle = '#0f1a14'; ctx.fillText(label, x1 + 3 * s, ly - 4 * s);
      ctx.beginPath(); ctx.arc((x1 + x2) / 2, (y1 + y2) / 2, 3 * s, 0, 7); ctx.fillStyle = col; ctx.fill();
    }
    ctx.strokeStyle = '#ff4d4d'; ctx.lineWidth = 3 * s; ctx.setLineDash([14 * s, 8 * s]);
    ctx.beginPath(); ctx.moveTo(0, lineY); ctx.lineTo(W, lineY); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#ff4d4d'; ctx.font = `700 ${Math.round(12 * s)}px "Space Grotesk",system-ui,sans-serif`;
    ctx.fillText('COUNTING LINE', 10 * s, lineY - 7 * s);
    return inFrame;
  }

  function redraw() {
    if (!video.videoWidth) return;
    ctx.drawImage(video, 0, 0, stage.width, stage.height);
    drawOverlay(stage.height * lineFrac());
  }

  function updateCounts(inFrame) {
    const c = st ? st.counts : { car: 0, motorcycle: 0, bus: 0, truck: 0 };
    const total = NAMES.reduce((a, n) => a + c[n], 0), max = Math.max(1, ...NAMES.map(n => c[n]));
    $('total').textContent = total;
    NAMES.forEach(n => { $('cnt-' + n).textContent = c[n]; $('bar-' + n).style.width = (c[n] / max * 100) + '%'; $('pr-' + n).textContent = c[n]; });
    $('down').textContent = st ? st.dir.down : 0; $('up').textContent = st ? st.dir.up : 0;
    $('inFrame').textContent = inFrame || 0;
    updateCheck();
  }

  // ---------------- Heat map ----------------
  function addHeat() {
    const W = stage.width, H = stage.height;
    for (const t of st.tracks) {
      if (t.lost) continue;
      const gx = Math.min(st.gw - 1, Math.max(0, Math.floor((t.box[0] + t.box[2]) / 2 / W * st.gw)));
      const gy = Math.min(st.gh - 1, Math.max(0, Math.floor(t.box[3] / H * st.gh)));
      st.heat[t.cls][gy * st.gw + gx]++;
    }
  }

  function blur(src, w, h) { // 3 box-blur passes ~ gaussian
    let a = Float32Array.from(src), b = new Float32Array(a.length);
    for (let p = 0; p < 3; p++) {
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        let s = 0, n = 0; for (let k = -1; k <= 1; k++) { const xx = x + k; if (xx >= 0 && xx < w) { s += a[y * w + xx]; n++; } } b[y * w + x] = s / n; }
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        let s = 0, n = 0; for (let k = -1; k <= 1; k++) { const yy = y + k; if (yy >= 0 && yy < h) { s += b[yy * w + x]; n++; } } a[y * w + x] = s / n; }
    }
    return a;
  }

  const jet = v => { // matplotlib/OpenCV-style JET
    const r = Math.min(1, Math.max(0, 1.5 - Math.abs(4 * v - 3)));
    const g = Math.min(1, Math.max(0, 1.5 - Math.abs(4 * v - 2)));
    const b = Math.min(1, Math.max(0, 1.5 - Math.abs(4 * v - 1)));
    return [r * 255, g * 255, b * 255];
  };

  function renderHeat() {
    if (!st || !st.firstFrame) return;
    const hc = $('heat'), W = st.firstFrame.width, H = st.firstFrame.height;
    hc.width = W; hc.height = H;
    const c = hc.getContext('2d');
    c.drawImage(st.firstFrame, 0, 0);
    const sel = $('heatClass').value;
    const raw = new Float32Array(st.gw * st.gh);
    (sel === 'all' ? NAMES : [sel]).forEach(n => st.heat[n].forEach((v, i) => raw[i] += v));
    const g = blur(raw, st.gw, st.gh), mx = Math.max(...g);
    if (mx <= 0) return;
    const small = document.createElement('canvas'); small.width = st.gw; small.height = st.gh;
    const sc = small.getContext('2d'), img = sc.createImageData(st.gw, st.gh);
    for (let i = 0; i < g.length; i++) {
      const v = g[i] / mx, [r, gg, b] = jet(v);
      img.data[i * 4] = r; img.data[i * 4 + 1] = gg; img.data[i * 4 + 2] = b;
      img.data[i * 4 + 3] = Math.min(1, v * 1.5) * 0.65 * 255;
    }
    sc.putImageData(img, 0, 0);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(small, 0, 0, W, H);
  }
  $('heatClass').addEventListener('change', renderHeat);

  // ---------------- Count check (notebook cell 7) ----------------
  function updateCheck() {
    let gtT = 0, prT = 0, any = false;
    NAMES.forEach(n => {
      const raw = $('gt-' + n).value, pr = st ? st.counts[n] : 0; prT += pr;
      if (raw === '') { $('er-' + n).textContent = '–'; $('ac-' + n).textContent = '–'; return; }
      const gt = Math.max(0, +raw); gtT += gt; any = true;
      const e = pr - gt, acc = Math.max(0, 1 - Math.abs(e) / Math.max(gt, 1)) * 100;
      $('er-' + n).textContent = (e > 0 ? '+' : '') + e; $('er-' + n).className = e > 0 ? 'pos' : e < 0 ? 'neg' : '';
      $('ac-' + n).textContent = acc.toFixed(1) + '%';
    });
    const e = prT - gtT, acc = Math.max(0, 1 - Math.abs(e) / Math.max(gtT, 1)) * 100;
    $('checkFoot').innerHTML = `<tr><td>Total</td><td>${any ? gtT : '–'}</td><td>${prT}</td><td>${any ? (e > 0 ? '+' : '') + e : '–'}</td><td>${any ? acc.toFixed(1) + '%' : '–'}</td></tr>`;
  }
  NAMES.forEach(n => $('gt-' + n).addEventListener('input', updateCheck));

  // ---------------- Video loading ----------------
  function loadFile(f) {
    if (!f || !f.type.startsWith('video/')) { setStatus('Please choose a video file (MP4, WebM or MOV).', 'err'); return; }
    stopReq = true;
    if (videoURL) URL.revokeObjectURL(videoURL);
    videoURL = URL.createObjectURL(f);
    video.src = videoURL;
    video.onloadeddata = async () => {
      const W = video.videoWidth, H = video.videoHeight;
      stage.width = W; stage.height = H;
      $('drop').hidden = true; stage.hidden = false;
      resetState();
      await seek(0); redraw();
      setStatus(session ? `${f.name} · ${W}×${H} · ${video.duration.toFixed(1)} s. Set the line, then press Start counting.` : 'Video loaded. Waiting for the model…', session ? 'ok' : '');
      updateButtons();
    };
    video.onerror = () => setStatus('This browser cannot play that video. Try an MP4 (H.264) file.', 'err');
  }
  $('pick').addEventListener('click', () => $('file').click());
  $('drop').addEventListener('click', e => { if (e.target.id !== 'pick') $('file').click(); });
  $('file').addEventListener('change', e => loadFile(e.target.files[0]));
  ['dragenter', 'dragover'].forEach(ev => document.addEventListener(ev, e => { e.preventDefault(); $('drop').classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => document.addEventListener(ev, e => { e.preventDefault(); $('drop').classList.remove('over'); }));
  document.addEventListener('drop', e => { const f = e.dataTransfer.files[0]; if (f) loadFile(f); });

  function seek(t) {
    return new Promise(res => {
      if (Math.abs(video.currentTime - t) < 1e-3 && video.readyState >= 2) return res();
      const done = () => { video.removeEventListener('seeked', done); res(); };
      video.addEventListener('seeked', done); video.currentTime = t;
    });
  }

  function resetState() {
    const W = video.videoWidth, H = video.videoHeight, gh = Math.max(8, Math.round(GRID_W * H / W));
    const heat = {}; NAMES.forEach(n => heat[n] = new Float32Array(GRID_W * gh));
    st = { tracks: [], nextId: 0, counts: { car: 0, motorcycle: 0, bus: 0, truck: 0 }, dir: { up: 0, down: 0 },
      events: [], t: 0, rate: +$('rate').value, gw: GRID_W, gh, heat, firstFrame: null, frames: 0, ms: 0 };
    updateCounts(0); $('progress').hidden = true; $('progress').firstChild.style.width = '0';
    $('results').hidden = true; $('perf').textContent = '';
  }

  function updateButtons() {
    const ready = !!session && !!videoURL;
    $('run').disabled = !ready || running;
    $('run').textContent = st && st.t > 0 && st.t < video.duration ? 'Resume' : 'Start counting';
    $('stop').disabled = !running;
    $('reset').disabled = !videoURL || running;
    $('rate').disabled = running || (st && st.t > 0);
  }

  // ---------------- Main loop ----------------
  async function run() {
    if (!session || running) return;
    if (st.t >= video.duration) resetState();
    running = true; stopReq = false; st.rate = +$('rate').value; updateButtons();
    $('progress').hidden = false;
    const W = stage.width, H = stage.height, dt = 1 / st.rate;
    if (!st.firstFrame) {
      await seek(0);
      const f = document.createElement('canvas'); f.width = W; f.height = H; f.getContext('2d').drawImage(video, 0, 0); st.firstFrame = f;
    }
    setStatus('Counting… you can pause at any time.');
    while (!stopReq && st.t <= video.duration) {
      await seek(Math.min(st.t, video.duration - 0.001));
      const t0 = performance.now();
      const dets = await detect(video, W, H);
      const lineY = H * lineFrac();
      trackStep(dets, lineY);
      addHeat();
      st.ms += performance.now() - t0; st.frames++;
      ctx.drawImage(video, 0, 0, W, H);
      const inF = drawOverlay(lineY);
      updateCounts(inF);
      const p = Math.min(1, st.t / video.duration);
      $('progress').firstChild.style.width = (p * 100) + '%';
      const avg = st.ms / st.frames, left = (video.duration - st.t) * st.rate * avg / 1000;
      $('perf').textContent = `${avg.toFixed(0)} ms per frame · ${st.frames} frames · about ${Math.ceil(left)} s left`;
      st.t += dt;
      await new Promise(r => setTimeout(r, 0));
    }
    running = false;
    const finished = st.t > video.duration;
    const total = NAMES.reduce((a, n) => a + st.counts[n], 0);
    if (st.frames) $('perf').textContent = `${(st.ms / st.frames).toFixed(0)} ms per frame · ${st.frames} frames analysed`;
    setStatus(finished ? `Done. ${total} vehicles counted in ${video.duration.toFixed(1)} s of video.` : 'Paused. Press Resume to continue.', 'ok');
    $('results').hidden = false; renderHeat(); updateButtons();
  }

  $('run').addEventListener('click', run);
  $('stop').addEventListener('click', () => { stopReq = true; });
  $('reset').addEventListener('click', async () => { resetState(); await seek(0); redraw(); updateButtons(); setStatus('Reset. Press Start counting.', 'ok'); });

  // ---------------- Downloads ----------------
  const download = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  $('dlCsv').addEventListener('click', () => {
    const rows = [['time_s', 'track_id', 'type', 'direction'], ...st.events.map(e => [e.time.toFixed(2), e.id, e.cls, e.dir])];
    rows.push([], ['type', 'count'], ...NAMES.map(n => [n, st.counts[n]]), ['total', NAMES.reduce((a, n) => a + st.counts[n], 0)]);
    download(new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' }), 'vehicle_counts.csv');
  });
  $('dlHeat').addEventListener('click', () => $('heat').toBlob(b => download(b, `heatmap_${$('heatClass').value}.png`)));
  $('dlFrame').addEventListener('click', () => stage.toBlob(b => download(b, 'vehicle_count_frame.png')));

  updateCounts(0); updateCheck();
  loadModel();
})();
