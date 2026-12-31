(() => {
  'use strict';

  /* ───── easy things to personalise ───── */
  const FROM = 'Your best friend';          // how the letter is signed
  const NEW_YEAR = new Date(2027, 0, 1);    // midnight, in the visitor's own timezone
  const NOTES = [
    'Thank you for all the smiles you bring into my life. Even on my lowest days.',
    'Thank you for being there EVERYTIME',
    'Thank you for understanding and letting me be myself',
    'Thank you for listening to my nonsense. You deserve a medal.',
    'Thank you for putting up with this boring human all year long .',
    'Thank you for helping me discover little parts of myself I never knew existed ',
    'Thank you for making even my tiniest, silliest, and most pointless wishes come true. ',
    'Thank you for being YOU. Nobody else applied for the job.',           // the last one gets the big card
  ];

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PASTELS = ['#ffd97a', '#8fc5ff', '#cdb4db', '#8fe0b0', '#ffb38a', '#bde0fe', '#ffc8dd'];

  if ($('#fromName')) $('#fromName').textContent = FROM;

  /* ───── sound: everything is synthesised, no audio files ───── */
  let actx = null, master = null, muted = false;
  function audio() {
    if (!actx) {
      try {
        actx = new (window.AudioContext || window.webkitAudioContext)();
        master = actx.createGain();
        master.gain.value = muted ? 0 : 1;
        master.connect(actx.destination);
      } catch { return null; }
    }
    if (actx.state === 'suspended') actx.resume();
    return actx;
  }
  function tone(freq, dur = 0.25, { type = 'sine', vol = 0.12, when = 0, to = null } = {}) {
    const a = audio();
    if (!a || muted) return;
    const t = a.currentTime + when;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }
  const sfx = {
    pop: () => tone(560, 0.13, { type: 'triangle', vol: 0.22, to: 130 }),
    chime: () => { tone(880, 0.5); tone(1318, 0.7, { when: 0.1 }); },
    sparkle: () => [1568, 1976, 2349, 3136].forEach((f, i) => tone(f, 0.35, { when: i * 0.07, vol: 0.06 })),
    boom: () => tone(150, 0.55, { vol: 0.1, to: 38 }),
    tick: () => tone(1500, 0.025, { type: 'square', vol: 0.025 }),
    count: () => tone(440, 0.25, { type: 'triangle', vol: 0.18 }),
    paper: () => { tone(700, 0.12, { type: 'triangle', vol: 0.06, to: 1100 }); tone(523, 0.6, { when: 0.12, vol: 0.08 }); },
  };
  // a music-box Auld Lang Syne for the moment 2027 arrives
  function auldLangSyne() {
    const N = { C4: 261.63, D4: 293.66, F4: 349.23, G4: 392, A4: 440, C5: 523.25, D5: 587.33 };
    const tune = [['C4', 1], ['F4', 1.5], ['F4', 0.5], ['F4', 1], ['A4', 1], ['G4', 1.5], ['F4', 0.5], ['G4', 1], ['A4', 1],
      ['F4', 1.5], ['F4', 0.5], ['A4', 1], ['C5', 1], ['D5', 3], ['D5', 1], ['C5', 1.5], ['A4', 0.5], ['A4', 1], ['F4', 1],
      ['G4', 1.5], ['F4', 0.5], ['G4', 1], ['A4', 1], ['F4', 1.5], ['D4', 0.5], ['D4', 1], ['C4', 1], ['F4', 3]];
    const beat = 0.44;
    let t = 0.3;
    for (const [n, b] of tune) {
      tone(N[n] * 2, 1.3, { when: t, vol: 0.11 });
      tone(N[n] * 4, 0.5, { when: t, vol: 0.02, type: 'triangle' });
      t += b * beat;
    }
  }
  $('#soundBtn').addEventListener('click', () => {
    muted = !muted;
    if (master) master.gain.value = muted ? 0 : 1;
    $('#soundBtn').classList.toggle('off', muted);
    if (!muted) sfx.chime();
  });

  /* ───── Twinkle, the little guide ───── */
  const bubble = $('#bubble');
  let sayTimer;
  function say(text, ms = 6500) {
    bubble.textContent = text;
    bubble.classList.add('show');
    clearTimeout(sayTimer);
    sayTimer = setTimeout(() => bubble.classList.remove('show'), ms);
  }
  const BOOPS = [
    'Boop! ✦', 'Stop poking me, I\'m working.', 'Someone spent hours on this. Act impressed.',
    'I checked. You have zero bad qualities. Okay, maybe six.', 'I\'m a star. I don\'t get paid for this.',
    'Fun fact: nobody else gets a website. Just you.', 'Keep scrolling, the good stuff is further down.',
  ];
  $('#buddyBtn').addEventListener('click', () => { sfx.sparkle(); say(pick(BOOPS), 4500); });

  /* ───── floating hearts, stars & sparkles ───── */
  const floaties = $('#floaties');
  for (let i = 0; i < (innerWidth < 600 ? 16 : 26); i++) {
    const el = document.createElement('span');
    el.className = 'floaty';
    el.textContent = pick(['✦', '★', '✿', '✧', '☆', '☺', '♪', '☺']);
    el.style.cssText = `left:${rand(0, 100)}%;font-size:${rand(12, 30)}px;color:${pick(PASTELS)};` +
      `animation-duration:${rand(11, 24)}s;animation-delay:${-rand(0, 24)}s;--sway:${rand(-60, 60)}px`;
    floaties.appendChild(el);
  }

  /* a tiny heart wherever he taps, and a sparkle trail behind the mouse */
  function fleck(cls, x, y, extra = '') {
    const h = document.createElement('span');
    h.className = cls;
    h.textContent = pick(['✦', '★', '✧']);
    h.style.cssText = `left:${x - 8}px;top:${y - 14}px;color:${pick(PASTELS)};${extra}`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 900);
  }
  addEventListener('pointerdown', (e) => {
    if (!calm) fleck('tap-heart', e.clientX, e.clientY, `--dx:${rand(-30, 30)}px;--r:${rand(-40, 40)}deg`);
  });
  let lastTrail = 0;
  addEventListener('pointermove', (e) => {
    if (calm || e.pointerType !== 'mouse' || e.timeStamp - lastTrail < 55) return;
    lastTrail = e.timeStamp;
    fleck('trail', e.clientX + rand(-6, 6), e.clientY + rand(4, 14));
  });

  /* ───── confetti + fireworks canvas ───── */
  const fx = $('#fx');
  const ctx = fx.getContext('2d');
  let W = 0, H = 0, parts = [], running = false;
  function sizeFx() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    fx.width = W * dpr; fx.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  sizeFx();
  addEventListener('resize', sizeFx);

  function frame() {
    ctx.clearRect(0, 0, W, H);
    parts = parts.filter((p) => p.life > 0 && p.y < H + 40);
    for (const p of parts) {
      p.life--;
      if (p.kind === 'confetti') {
        p.vy += 0.13; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = Math.min(1, p.life / 30);
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.rot * 1.7));
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      } else {
        p.vy += 0.045; p.vx *= 0.972; p.vy *= 0.972;
        const ox = p.x, oy = p.y;
        p.x += p.vx; p.y += p.vy;
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.max(0, p.life / p.max);
        ctx.strokeStyle = `hsl(${p.hue} 100% ${p.life > p.max * 0.7 ? 88 : 68}%)`;
        ctx.lineWidth = p.size; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(ox - p.vx, oy - p.vy); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    if (parts.length) requestAnimationFrame(frame); else running = false;
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(frame); } }

  function confetti(x = W / 2, y = H / 2, n = 110, colors = PASTELS) {
    if (calm) n = Math.min(n, 24);
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), s = rand(3, 13);
      parts.push({ kind: 'confetti', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 5,
        rot: rand(0, 6), vr: rand(-0.25, 0.25), w: rand(6, 12), h: rand(8, 16), color: pick(colors), life: rand(120, 220) });
    }
    kick();
  }
  function firework(x = rand(W * 0.12, W * 0.88), y = rand(H * 0.1, H * 0.55)) {
    const hue = pick([340, 320, 45, 200, 265, 20, 170]);
    const n = calm ? 20 : Math.round(rand(55, 85));
    const power = rand(4.5, 8);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rand(-0.1, 0.1), s = power * rand(0.55, 1);
      const max = rand(55, 95);
      parts.push({ kind: 'spark', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, hue: hue + rand(-18, 18), size: rand(1.6, 3.2), life: max, max });
    }
    kick();
  }
  function fireworksShow(ms = 9000) {
    const end = Date.now() + ms;
    (function next() {
      if (Date.now() > end) return;
      firework();
      if (Math.random() < 0.35) setTimeout(firework, 160);
      setTimeout(next, rand(260, 620));
    })();
  }
  const centerOf = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  /* ───── Scene 1: press and hold to melt the seal ───── */
  const gate = $('#gate'), envelope = $('#envelope'), journey = $('#journey'), openBtn = $('#openBtn');
  const HOLD_MS = 1100;
  let opened = false, holdStart = 0, holdRaf = 0;

  function holdStep() {
    const p = Math.min(1, (performance.now() - holdStart) / HOLD_MS);
    gate.style.setProperty('--p', p.toFixed(3));
    if (p >= 1) { gate.classList.remove('holding'); holdStart = 0; openSurprise(); return; }
    holdRaf = requestAnimationFrame(holdStep);
  }
  function holdBegin(e) {
    if (opened || holdStart) return;
    e.preventDefault();
    audio();
    tone(260, HOLD_MS / 1000, { to: 880, vol: 0.05, type: 'triangle' });
    holdStart = performance.now();
    gate.classList.add('holding');
    holdStep();
  }
  function holdEnd() {
    if (!holdStart || opened) return;
    cancelAnimationFrame(holdRaf);
    holdStart = 0;
    gate.classList.remove('holding');
    gate.style.setProperty('--p', 0);
    $('#gateTip').textContent = 'that was a tap. I said HOLD. 🙄';
  }
  for (const el of [envelope, openBtn]) {
    el.addEventListener('pointerdown', holdBegin);
    el.addEventListener('pointerup', holdEnd);
    el.addEventListener('pointerleave', holdEnd);
    el.addEventListener('pointercancel', holdEnd);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    // keyboard and screen-reader users just press it
    el.addEventListener('click', (e) => { if (e.detail === 0) { audio(); openSurprise(); } });
  }
  gate.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || opened) return;
    envelope.style.setProperty('--ry', `${((e.clientX / innerWidth) - 0.5) * 24}deg`);
    envelope.style.setProperty('--rx', `${(0.5 - (e.clientY / innerHeight)) * 18}deg`);
  });

  async function openSurprise() {
    if (opened) return;
    opened = true;
    envelope.style.setProperty('--rx', '0deg'); envelope.style.setProperty('--ry', '0deg');
    envelope.classList.add('open');
    openBtn.style.visibility = 'hidden';
    const tip = $('#gateTip');
    tip.classList.add('loading');
    tip.textContent = '';
    sfx.sparkle();
    await sleep(1100);
    sfx.pop();
    confetti(...centerOf(envelope), 140);
    // a very professional loading sequence
    for (const line of ['Loading friendship… 42%', 'Calculating how annoying you are…', 'Error: number too large. Skipping.', 'Okay, ready! 🎉']) {
      tip.textContent = line;
      sfx.tick();
      await sleep(calm ? 300 : 900);
    }
    journey.hidden = false;
    document.body.classList.remove('locked');
    scrollTo(0, 0);
    gate.classList.add('leaving');
    startJourney();
  }

  /* ───── Scene 2: typed thank-you ───── */
  async function type(el, text, speed) {
    el.classList.add('typing');
    if (calm) { el.textContent = text; } else {
      let i = 0;
      for (const ch of Array.from(text)) {
        el.textContent += ch;
        if (ch !== ' ' && i++ % 2 === 0) sfx.tick();
        await sleep(/[,.…]/.test(ch) ? speed * 6 : speed);
      }
    }
    el.classList.remove('typing');
  }
  async function startJourney() {
    observe();
    setupScratch();
    await sleep(700);
    say('Hi Chinna! I\'m Twinkle, your unpaid tour guide. Collect all 4 stars up there ↖');
    await type($('#type1'), 'Before we step into 2027, I have to say something… ', 38);
    await sleep(600);
    await type($('#type2'), 'Thank you for being a part of my 2026, Chinna. ', 55);
    const heart = document.createElement('span');
    heart.className = 'heart-beat';
    heart.textContent = '✨';
    $('#type2').appendChild(heart);
    sfx.chime();
    confetti(...centerOf(heart), 40);
    $('#cue').classList.add('show');
  }

  /* ───── reveal on scroll + Twinkle's hints per scene ───── */
  let revealed2027 = false;
  const HINTS = {
    jar: () => (done.jar ? '' : 'Tap the jar. 8 notes inside. No, there\'s no money in it.'),
    album: () => 'The fronts are polite. The backs are honest. Tap one.',
    receipt: () => 'Time to see the bill for this friendship. Hit print!',
    appreciation: () => (done.scratch ? '' : 'Scratch card below. No, you didn\'t win a car.'),
    newyear: () => (revealed2027 ? 'Tap the sky for fireworks, and pop every balloon!' : 'This is the big one. Press the gold button when you\'re ready.'),
    letter: () => 'Feelings incoming. Brace yourself.',
    danger: () => 'Don\'t. I mean it. Just scroll past.',
    dear2027: () => 'This part is actually sincere. Mostly.',
    onemore: () => (done.promise ? 'Go on, open your gift. It\'s not socks.' : 'Answer honestly. (There is only one right answer.)'),
  };
  function observe() {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { threshold: 0.18 });
    $$('.reveal').forEach((el) => io.observe(el));

    const sio = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const line = HINTS[e.target.id] && HINTS[e.target.id]();
        if (line) say(line);
      }
    }, { rootMargin: '-45% 0px -45% 0px' });
    $$('.scene').forEach((el) => sio.observe(el));
  }

  /* ───── progress: four hearts unlock the gift ───── */
  const done = { jar: false, scratch: false, year: false, promise: false };
  function complete(key) {
    if (done[key]) return;
    done[key] = true;
    $$(`[data-k="${key}"]`).forEach((el) => el.classList.add('on'));
    const n = Object.values(done).filter(Boolean).length;
    setTimeout(() => { sfx.chime(); say(n === 4 ? 'All 4 stars! Your gift is unlocked at the very end. 🎁' : `Star ${n} of 4. Look at you, overachiever.`, 4500); }, 900);
    if (n === 4) $('#giftHint').textContent = 'All four stars collected. Go on, open it. 🎁';
  }

  /* ───── Scene 3: the thank-you jar ───── */
  const jarBtn = $('#jarBtn'), board = $('#board'), jarNotes = $$('.jn').reverse();
  const NOTE_COLORS = ['#ffe0ea', '#dcedff', '#fff5cc', '#ebdff5', '#dcf5e6'];
  let pulled = 0;
  jarBtn.addEventListener('click', () => {
    if (pulled >= NOTES.length) { confetti(...centerOf(jarBtn), 50); sfx.sparkle(); return; }
    sfx.pop();
    jarBtn.classList.remove('shake'); void jarBtn.offsetWidth; jarBtn.classList.add('shake');
    if (jarNotes[pulled]) jarNotes[pulled].classList.add('gone');
    const last = pulled === NOTES.length - 1;
    const note = document.createElement('div');
    note.className = 'note' + (last ? ' final' : '');
    note.textContent = NOTES[pulled];
    note.style.cssText = `--c:${NOTE_COLORS[pulled % NOTE_COLORS.length]};--rot:${last ? 0 : rand(-5, 5).toFixed(1)}deg;--trot:${rand(-8, 8).toFixed(1)}deg`;
    board.appendChild(note);
    pulled++;
    if (last) {
      $('#jarCount').textContent = 'empty jar. that\'s all the niceness I had.';
      setTimeout(() => confetti(...centerOf(note), 120), 350);
      complete('jar');
    } else {
      $('#jarCount').textContent = `${pulled} / ${NOTES.length} · keep going`;
    }
    if (pulled > 2) setTimeout(() => note.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
  });

  /* ───── polaroids: flip to read the back; real photos if photos1.jpg … photos4.jpg exist ───── */
  $$('.photo[data-photo]').forEach((slot) => {
    const img = new Image();
    img.onload = () => { slot.style.backgroundImage = `url("${img.src}")`; slot.classList.add('has-photo'); };
    img.src = `photos${slot.dataset.photo}.jpg`;
  });
  const flippedSet = new Set();
  $$('.polaroid').forEach((p) => {
    const flip = () => {
      p.classList.toggle('flipped');
      sfx.paper();
      flippedSet.add(p);
      if (flippedSet.size === 4 && !p.dataset.cheered) {
        $$('.polaroid').forEach((x) => { x.dataset.cheered = '1'; });
        confetti(...centerOf(p), 60);
        say('All four flipped. Now you know what I really think.');
      }
    };
    p.addEventListener('click', flip);
    p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  });

  /* ───── the friendship receipt ───── */
  $('#printBtn').addEventListener('click', () => {
    const btn = $('#printBtn'), clip = $('#receiptClip');
    btn.disabled = true; btn.textContent = 'printing…';
    clip.style.maxHeight = `${$('#receiptPaper').offsetHeight + 14}px`;
    let ticks = 0;
    const iv = setInterval(() => {
      tone(rand(180, 240), 0.05, { type: 'square', vol: 0.03 });
      if (++ticks > 32) {
        clearInterval(iv);
        btn.style.visibility = 'hidden';
        sfx.chime();
        confetti(...centerOf(clip), 50);
        say('Total: priceless. And no, you can\'t return it.');
      }
    }, 100);
    setTimeout(() => clip.scrollIntoView({ behavior: 'smooth', block: 'center' }), 1200);
  });

  /* ───── Scene 4: scratch card ───── */
  function setupScratch() {
    const box = $('#scratch'), c = $('#scratchCanvas'), g = c.getContext('2d');
    const r = box.getBoundingClientRect();
    const w = c.width = Math.round(r.width), h = c.height = Math.round(r.height);
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#d9c6ec'); grad.addColorStop(0.5, '#bcd9f7'); grad.addColorStop(1, '#f7bfd3');
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.55)';
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(rand(0, w), rand(0, h), rand(0.8, 2.6), 0, 7); g.fill(); }
    g.fillStyle = '#5b4a6b'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 30px Caveat, cursive';
    g.fillText('✦ scratch me ✦', w / 2, h / 2);
    g.globalCompositeOperation = 'destination-out';
    g.lineWidth = 38; g.lineCap = 'round'; g.lineJoin = 'round';

    let down = false, last = null, moves = 0;
    const pos = (e) => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left) * (w / b.width), (e.clientY - b.top) * (h / b.height)]; };
    const finish = () => {
      if (box.classList.contains('done')) return;
      box.classList.add('done');
      confetti(...centerOf(box), 70);
      complete('scratch');
    };
    const check = () => {
      const d = g.getImageData(0, 0, w, h).data;
      let clear = 0, total = 0;
      for (let i = 3; i < d.length; i += 64) { total++; if (d[i] === 0) clear++; }
      if (clear / total > 0.45) finish();
    };
    c.addEventListener('pointerdown', (e) => { down = true; last = pos(e); c.setPointerCapture(e.pointerId); e.preventDefault(); });
    c.addEventListener('pointermove', (e) => {
      if (!down) return;
      const p = pos(e);
      g.beginPath(); g.moveTo(...last); g.lineTo(...p); g.stroke();
      last = p;
      if (moves % 3 === 0) tone(rand(2200, 3200), 0.03, { type: 'sawtooth', vol: 0.012 });
      if (++moves % 12 === 0) check();
    });
    const up = () => { if (down) { down = false; check(); } };
    c.addEventListener('pointerup', up);
    c.addEventListener('pointercancel', up);
    $('#scratchSkip').addEventListener('click', finish);
  }

  /* ───── Scene 5: hello 2027 ───── */
  const night = $('#newyear'), stars = $('#nightStars');
  for (let i = 0; i < 60; i++) {
    const s = document.createElement('i');
    s.style.cssText = `left:${rand(0, 100)}%;top:${rand(0, 100)}%;animation-delay:${-rand(0, 3)}s;scale:${rand(0.5, 1.4)}`;
    stars.appendChild(s);
  }
  const pad = (n) => String(n).padStart(2, '0');
  let launched = false;
  function tickClock() {
    const left = NEW_YEAR - Date.now();
    if (left <= 0) {
      $('#countdown').style.display = 'none';
      $('#cdNote').textContent = '2027 is already here!';
      if (!launched) $('#launchBtn').textContent = 'Ring it in 🎆';
      // if the clock strikes midnight while he is on this page, celebrate by itself
      if (left > -1500 && !launched && opened) { night.scrollIntoView({ behavior: 'smooth' }); launch(true); }
      return;
    }
    const s = Math.floor(left / 1000);
    $('#cdH').textContent = pad(Math.floor(s / 3600));
    $('#cdM').textContent = pad(Math.floor(s / 60) % 60);
    $('#cdS').textContent = pad(s % 60);
    setTimeout(tickClock, 1000 - (Date.now() % 1000) + 20);
  }
  tickClock();

  async function launch(skipCount) {
    const btn = $('#launchBtn');
    if (launched) { if (revealed2027) { fireworksShow(6000); sfx.boom(); } return; }
    launched = true;
    audio();
    btn.disabled = true; btn.style.visibility = 'hidden';
    if (!skipCount) {
      $('#year').scrollIntoView({ behavior: 'smooth', block: 'center' });
      const big = $('#countBig');
      for (const n of ['3', '2', '1']) {
        big.textContent = n;
        big.classList.remove('tick'); void big.offsetWidth; big.classList.add('tick');
        sfx.count();
        await sleep(900);
      }
    }
    $('#year').classList.add('launched');
    sfx.sparkle();
    await sleep(900);
    night.classList.add('launched');
    revealed2027 = true;
    sfx.boom();
    auldLangSyne();
    fireworksShow(10000);
    confetti(W / 2, H * 0.35, 160);
    complete('year');
    await sleep(3000);
    btn.textContent = 'More fireworks 🎆';
    btn.disabled = false; btn.style.visibility = 'visible';
    say('Tap anywhere in the sky for your own fireworks. And pop those balloons!', 8000);
  }
  $('#launchBtn').addEventListener('click', () => launch(false));

  // his own fireworks, wherever he taps the sky
  night.addEventListener('click', (e) => {
    if (!revealed2027 || e.target.closest('button, input, form, .wish')) return;
    firework(e.clientX, e.clientY);
    sfx.boom();
  });

  // balloons hide the wishes
  let popped = 0;
  $$('.slot').forEach((slot) => {
    slot.querySelector('.balloon').addEventListener('click', (e) => {
      const color = getComputedStyle(slot).getPropertyValue('--bc').trim();
      confetti(...centerOf(e.currentTarget), 34, [color, '#ffffff', '#ffd97a']);
      sfx.pop();
      slot.classList.add('popped');
      $('#popCount').textContent = ++popped;
      if (popped === $$('.slot').length) {
        setTimeout(() => { sfx.sparkle(); fireworksShow(3000); say('All the wishes, zero terms and conditions. Now make one yourself below.', 7000); }, 500);
      }
    });
  });

  // the wish lantern: nothing is saved or sent anywhere
  let lanterns = 0;
  $('#lanternForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#wishInput');
    const [x, y] = centerOf(input);
    const l = document.createElement('div');
    l.className = 'lantern';
    l.style.left = `${x}px`; l.style.top = `${y - 30}px`;
    document.body.appendChild(l);
    setTimeout(() => l.remove(), 8200);
    sfx.sparkle();
    tone(392, 2.5, { vol: 0.05, to: 784 });
    const had = input.value.trim().length > 0;
    input.value = ''; input.blur();
    lanterns++;
    $('#lanternMsg').textContent = lanterns > 1
      ? `${lanterns} lanterns up there now. Greedy. I like it.`
      : (had ? 'There it goes. Only the stars can read it now. ✦' : 'A secret wish. Those count double. ✦');
  });

  /* ───── Scene 6: the letter unfolds ───── */
  const letter = $('#letterPaper');
  if (letter && $('#letterCover')) {
    [...letter.querySelectorAll('p')].forEach((p, i) => { p.style.transitionDelay = `${0.5 + i * 0.6}s`; });
    $('#letterCover').addEventListener('click', () => {
      $('#letterCover').hidden = true;
      $('#letterCover').style.display = 'none';
      letter.hidden = false;
      letter.classList.add('unfold');
      sfx.paper();
      requestAnimationFrame(() => requestAnimationFrame(() => letter.classList.add('in')));
    });
  }

  /* ───── the very serious question (the No button has other plans) ───── */
  const yesBtn = $('#yesBtn'), noBtn = $('#noBtn');
  const NO_LINES = ['No', 'are you sure?', 'nice try', 'nope, try again', 'not an option', 'wrong button!', 'okay fine… YES'];
  let dodges = 0, noBase = null;
  function dodge() {
    if (dodges >= NO_LINES.length - 1) return false;
    if (!noBase) noBase = noBtn.getBoundingClientRect();
    dodges++;
    noBtn.textContent = NO_LINES[dodges];
    sfx.pop();
    if (dodges < NO_LINES.length - 1) {
      let dx = rand(60, 150) * (Math.random() < 0.5 ? -1 : 1);
      dx = clamp(dx, 12 - noBase.left, innerWidth - 12 - noBase.right);
      const dy = rand(40, 110) * (Math.random() < 0.5 ? -1 : 1);
      noBtn.style.transform = `translate(${dx}px, ${dy}px) rotate(${rand(-14, 14)}deg)`;
    } else {
      noBtn.style.transform = 'none';
      say('See? Even the No button agrees.');
    }
    yesBtn.style.transform = `scale(${1 + dodges * 0.1})`;
    return true;
  }
  noBtn.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') dodge(); });
  noBtn.addEventListener('click', () => { if (!dodge()) saidYes(); });
  yesBtn.addEventListener('click', saidYes);
  function saidYes() {
    if (done.promise) return;
    confetti(...centerOf(yesBtn), 150);
    $('#ask').innerHTML = '<span class="tape tape-blue"></span><p class="lead">Signed, sealed and official:</p><h3>Best friends in 2027 too. 🤝</h3><p class="lead">(Like you had a choice.)</p>';
    sfx.sparkle();
    complete('promise');
  }

  /* ───── one more thing: the gift ───── */
  const gift = $('#gift');
  gift.addEventListener('click', () => {
    const missing = Object.keys(done).filter((k) => !done[k]);
    if (missing.length) {
      gift.classList.remove('nope'); void gift.offsetWidth; gift.classList.add('nope');
      tone(200, 0.2, { type: 'square', vol: 0.05, to: 120 });
      const names = { jar: 'empty the thank-you jar', scratch: 'scratch the secret card', year: 'ring in 2027', promise: 'answer the question above' };
      $('#giftHint').textContent = `Not yet! You still need to ${missing.map((k) => names[k]).join(', ')}. Tap a grey star to jump there.`;
      return;
    }
    gift.classList.add('open');
    sfx.pop();
    confetti(...centerOf(gift), 180);
    setTimeout(() => {
      $('#pass').classList.add('show');
      $('#giftHint').textContent = 'P.S. This one is the real gift.';
      sfx.sparkle();
      fireworksShow(3500);
      $('#finaleBtn').hidden = false;
      $('#pass').scrollIntoView({ behavior: 'smooth', block: 'center' });
      say('Almost done. Press the last button. This one you ARE allowed to press.', 9000);
    }, 700);
  });
  $('#replay').addEventListener('click', () => { scrollTo(0, 0); location.reload(); });

  /* ───── emoji rain, used by the forbidden button and the finale ───── */
  function rain(emojis, n = 30) {
    if (calm) n = 8;
    for (let i = 0; i < n; i++) {
      const el = document.createElement('span');
      el.className = 'rain';
      el.textContent = pick(emojis);
      el.style.cssText = `left:${rand(0, 96)}vw;font-size:${rand(22, 44)}px;animation-duration:${rand(2.2, 4.6)}s;animation-delay:${rand(0, 1.4)}s`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 6500);
    }
  }

  /* ───── DO NOT PRESS (he will press it) ───── */
  let presses = 0;
  const PRANKS = [
    () => { rain(['🍕', '😂', '🥳', '🤪', '⭐', '🎉', '🍩']); return ['I said DO NOT press. Typical Chinna.', 'seriously, stop', 'well. that happened.']; },
    () => { journey.classList.add('spin'); setTimeout(() => journey.classList.remove('spin'), 1300); return ['Great. Now the website is dizzy.', 'I\'m warning you', 'the website needs a minute.']; },
    () => { journey.classList.add('jelly'); setTimeout(() => journey.classList.remove('jelly'), 3200); return ['Fine. You broke it. Happy?', 'okay you win', 'everything is jelly now. your fault.']; },
  ];
  $('#dangerBtn').addEventListener('click', () => {
    const [line, label, note] = PRANKS[presses % PRANKS.length]();
    presses++;
    tone(180, 0.35, { type: 'sawtooth', vol: 0.06, to: 90 });
    sfx.pop();
    $('#dangerBtn').textContent = presses > 3 ? 'you have a problem' : label;
    $('#dangerNote').textContent = presses > 3 ? `pressed ${presses} times. go do something productive.` : note;
    say(presses > 3 ? `That\'s ${presses} presses. I\'m telling everyone.` : line);
  });

  /* ───── 2027 checklist + the wish machine ───── */
  const boxes = $$('#checklist input');
  boxes.forEach((box) => box.addEventListener('change', () => {
    if (!box.checked) { say('Unticking? Bold move. Tick it back.'); return; }
    sfx.pop();
    confetti(...centerOf(box), 22);
    say(box.dataset.say, 5000);
    if (boxes.every((b) => b.checked)) {
      $('#checkDone').textContent = 'Approved. 2027 has been officially informed.';
      setTimeout(() => { sfx.chime(); confetti(...centerOf($('#checklist')), 120); }, 400);
    }
  }));
  const MACHINE = [
    'May your bank balance grow faster than your list of excuses.',
    'May all your plans work out this year. Unlike some of your previous plans. 😂',
    'New year, new goals, same old nonsense. Don\'t change too much!',
    'May your alarm finally win an argument with you.',
    'May your "I\'ll start on Monday" meet an actual Monday.',
    'May your Wi-Fi be strong and your replies be faster. Yes, that\'s a hint.',
    'May you get rich enough to sponsor all our plans.',
    'May your phone battery last as long as your voice notes.',
    'May your confidence stay exactly as unreasonably high as it is now.',
    'May every "quick 5 minute call" with me keep lasting an hour.',
    'May your problems be as short-lived as your new year resolutions.',
    'Out of wishes. Kidding. I\'ll never run out for you. Press again.',
  ];
  let wishIdx = 0;
  if ($('#machineBtn')) $('#machineBtn').addEventListener('click', async () => {
    const screen = $('#machineScreen'), btn = $('#machineBtn');
    btn.disabled = true;
    screen.classList.add('rolling');
    for (let i = 0; i < 9; i++) { screen.textContent = pick(['🎰', '⭐', '🍀', '🎉', '💰', '😎', '🏆']).repeat(3); sfx.tick(); await sleep(90); }
    screen.classList.remove('rolling');
    screen.textContent = MACHINE[wishIdx++ % MACHINE.length];
    screen.classList.remove('ding'); void screen.offsetWidth; screen.classList.add('ding');
    sfx.chime();
    btn.textContent = 'Another one 🎰';
    btn.disabled = false;
  });

  /* ───── the big finale ───── */
  const finale = $('#finale');
  let finaleLoop = 0;
  async function showFinale() {
    finale.hidden = false;
    document.body.classList.add('locked');
    sfx.boom();
    auldLangSyne();
    fireworksShow(6000);
    confetti(W / 2, H * 0.4, 200);
    rain(['🥳', '🎉', '🎈', '⭐', '🎊', '😎'], 40);
    finaleLoop = setInterval(() => { firework(); if (Math.random() < 0.3) rain(['🎈', '🎉', '⭐'], 6); }, 1100);
    const sd = $('#selfDestruct');
    await sleep(5200);
    for (const t of ['This website will self-destruct in 5…', '4…', '3…', '2…', 'Just kidding. It took way too long to make. Happy New Year, Chinna!']) {
      if (finale.hidden) return;
      sd.textContent = t;
      sfx.tick();
      await sleep(t.length < 4 ? 750 : 1300);
    }
    sfx.sparkle();
    confetti(W / 2, H * 0.5, 160);
  }
  $('#finaleBtn').addEventListener('click', showFinale);
  $('#moreBoom').addEventListener('click', (e) => { e.stopPropagation(); fireworksShow(5000); sfx.boom(); rain(['🥳', '🎉', '🎈'], 20); });
  $('#finaleClose').addEventListener('click', (e) => {
    e.stopPropagation();
    clearInterval(finaleLoop);
    finale.hidden = true;
    document.body.classList.remove('locked');
    $('#selfDestruct').textContent = '';
  });
  finale.addEventListener('click', (e) => { firework(e.clientX, e.clientY); sfx.boom(); });
})();
