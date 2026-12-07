document.documentElement.classList.add('js');

// Intro lumineuse (une fois par visite)
const root = document.documentElement;
const introDone = new Promise(resolve => {
  const intro = document.getElementById('intro');
  if (!intro || !root.classList.contains('intro-on')) { root.classList.remove('intro-on', 'intro-hold'); resolve(); return; }
  try { sessionStorage.setItem('ichtusIntro', '1'); } catch (e) {}
  let done = false;
  const reveal = () => root.classList.remove('intro-hold');
  const finish = () => { if (done) return; done = true; reveal(); root.classList.remove('intro-on'); intro.remove(); resolve(); };
  const t1 = setTimeout(reveal, 4400), t2 = setTimeout(finish, 5300);
  intro.querySelector('.intro-skip').addEventListener('click', () => { clearTimeout(t1); clearTimeout(t2); finish(); });
});

// Compte à rebours jusqu'au lancement officiel
const cd = document.querySelector('.countdown');
if (cd) {
  const target = Date.parse(cd.dataset.launch);
  const out = {};
  cd.querySelectorAll('[data-u]').forEach(el => { out[el.dataset.u] = el; });
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s -= d * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); s -= m * 60;
    out.d.textContent = d; out.h.textContent = pad(h); out.m.textContent = pad(m); out.s.textContent = pad(s);
  };
  tick();
  setInterval(tick, 1000);
}

// Apparition douce des sections au défilement
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('in'));
}

// Maquette : les formulaires ne sont pas encore branchés
document.querySelectorAll('form[data-demo]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const b = f.querySelector('button[type="submit"]');
  if (b) { b.textContent = 'Merci ! (maquette : envoi pas encore branché)'; b.disabled = true; }
}));
document.querySelectorAll('[data-demo-link]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  a.textContent = 'Maquette : HelloAsso sera branché ici';
}));

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Compteurs qui défilent
const counters = document.querySelectorAll('[data-count]');
if (counters.length && 'IntersectionObserver' in window && !reduce) {
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count, t0 = performance.now(), dur = 1200;
    const step = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    el.textContent = 0; requestAnimationFrame(step); co.unobserve(el);
  }), { threshold: .6 });
  counters.forEach(el => co.observe(el));
}

// Carte de France
const map = document.getElementById('france');
if (map) {
  const deps = [...map.querySelectorAll('.deps path')];
  const home = map.querySelector('#dep-06');
  const hb = home.getBBox(), hx = hb.x + hb.width / 2, hy = hb.y + hb.height / 2;
  const beacon = map.querySelector('.beacon');
  beacon.setAttribute('transform', `translate(${hx} ${hy})`);
  home.classList.add('home');
  const maxD = 620;
  deps.forEach(p => {
    const b = p.getBBox(), d = Math.hypot(b.x + b.width / 2 - hx, b.y + b.height / 2 - hy);
    p.style.setProperty('--delay', reduce ? '0s' : `${(d / maxD * 2.4).toFixed(2)}s`);
  });
  const light = () => map.classList.add('lit');
  if ('IntersectionObserver' in window && !reduce) {
    const mo = new IntersectionObserver(es => { if (es[0].isIntersecting) { light(); mo.disconnect(); } }, { threshold: .35 });
    mo.observe(map);
  } else light();

  const name = document.getElementById('dep-name'), msg = document.getElementById('dep-msg'), sel = document.getElementById('dep-select');
  const local = ['06', '83', '13', '04', '05', '84'];
  const show = p => {
    deps.forEach(x => x.classList.toggle('sel', x === p));
    name.textContent = `${p.dataset.id} · ${p.dataset.name}`;
    msg.textContent = p.dataset.id === '06' ? "C'est ici que tout commence. Rejoins l'équipe de lancement."
      : ['83'].includes(p.dataset.id) ? 'Le Var fait partie du lancement. Ton église peut être parmi les premières partenaires.'
      : local.includes(p.dataset.id) ? 'Tout près de notre premier foyer. Tu peux déjà devenir conseiller : on accompagne en ligne.'
      : "ICHTUS commence sur la Côte d'Azur, puis s'ouvrira à toute la France. Tu peux déjà devenir conseiller : on accompagne en ligne, où que tu sois.";
  };
  deps.forEach(p => {
    p.addEventListener('mouseenter', () => show(p));
    p.addEventListener('click', () => { show(p); sel.value = p.dataset.id; });
  });
  sel.addEventListener('change', () => { const p = map.querySelector(`#dep-${sel.value}`); if (p) show(p); });
}

// Simulateur de don
const range = document.getElementById('sim-range');
if (range) {
  const amt = document.getElementById('sim-amount'), ppl = document.getElementById('sim-people'), cta = document.getElementById('sim-cta'), dots = document.getElementById('sim-dots');
  const upd = () => {
    const v = +range.value, n = Math.floor(v * 12 / 30);
    amt.textContent = v; ppl.textContent = n; cta.textContent = `Je donne ${v} € par mois`;
    range.style.setProperty('--p', `${(v - range.min) / (range.max - range.min) * 100}%`);
    const prev = dots.children.length, want = Math.min(n, 60);
    while (dots.children.length > want) dots.lastElementChild.remove();
    for (let i = prev; i < want; i++) {
      const k = i % 5, a = k === 2 ? '#22C3E6' : '#6D4AFF', bb = k === 2 ? '#6D4AFF' : '#22C3E6';
      const f = document.createElement('span'); f.className = 'sim-fish'; f.style.setProperty('--d', `${(i % 7) * -0.23}s`);
      f.innerHTML = `<svg viewBox="-10 -10 120 124" width="32" height="32"><g transform="rotate(10 50 52)"><g transform="translate(0 6)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M50 12 C 24 12, 14 40, 26 56 C 36 68, 46 72, 67 97" stroke="${a}" stroke-width="12"/><path d="M50 12 C 76 12, 86 40, 74 56 C 64 68, 54 72, 38 90" stroke="${bb}" stroke-width="12"/><path d="M40 38 L60 38" stroke="#FFC531" stroke-width="9"/></g></g></svg>`;
      dots.append(f);
    }
  };
  range.addEventListener('input', upd); upd();
}

// Barre d'action qui apparaît après le haut de page
const sticky = document.getElementById('sticky-cta'), stage = document.querySelector('.stage');
if (sticky && stage && 'IntersectionObserver' in window) {
  new IntersectionObserver(es => sticky.classList.toggle('show', !es[0].isIntersecting)).observe(stage);
}

// L'ampoule s'allume, puis devient poisson et part avec le banc, puis revient : en boucle
const wrap = document.querySelector('.logo-wrap'), school = document.querySelector('.hero-school'), stageEl = document.querySelector('.stage');
if (wrap && school && stageEl && !reduce && wrap.animate) {
  const glow = document.createElement('span'); glow.className = 'bulb-glow'; glow.setAttribute('aria-hidden', 'true'); wrap.prepend(glow);
  const hl = document.querySelector('.stage .hl'), hlGlow = document.createElement('span');
  hlGlow.className = 'hl-glow'; hlGlow.setAttribute('aria-hidden', 'true'); if (hl) hl.append(hlGlow);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const svgEl = () => wrap.querySelector('svg');

  const Y = '#FFC531', V = '#6D4AFF', C = '#22C3E6';
  // l'ampoule s'allume par à-coups, devient toute jaune, et brille de plus en plus
  const lightUp = async () => {
    const svg = svgEl(), rays = [...svg.querySelectorAll('.l-ray')], la = svg.querySelector('.l-a'), lb = svg.querySelector('.l-b'), bar = svg.querySelector('.l-bar');
    rays.forEach(r => r.getAnimations().forEach(x => x.cancel()));
    const flick = [0, 1, 0, 0, 1, 0, .4, 1, .3, 1, 1];
    const offs = [0, .08, .12, .2, .26, .3, .4, .46, .5, .6, 1];
    const D = 2600, opt = { duration: D, easing: 'linear', fill: 'forwards' };
    la.animate(flick.map((k, i) => ({ stroke: k > .5 ? Y : V, offset: offs[i], easing: 'steps(1, end)' })), opt);
    lb.animate(flick.map((k, i) => ({ stroke: k > .5 ? Y : C, offset: offs[i], easing: 'steps(1, end)' })), opt);
    glow.animate(flick.map((k, i) => ({ opacity: k * .9, transform: 'scale(1)', offset: offs[i], easing: 'steps(1, end)' })), opt);
    rays.forEach(r => r.animate(flick.map((k, i) => ({ opacity: .25 + k * .75, offset: offs[i], easing: 'steps(1, end)' })), opt));
    hlGlow.animate(flick.map((k, i) => ({ opacity: k, offset: offs[i], easing: 'steps(1, end)' })), opt);
    await wait(D);
    // la lumière s'intensifie
    glow.animate([{ opacity: .9, transform: 'scale(1)' }, { opacity: 1, transform: 'scale(1.9)' }], { duration: 1400, easing: 'ease-out', fill: 'forwards' });
    rays.forEach((r, i) => r.animate([{ strokeWidth: 6, opacity: 1 }, { strokeWidth: 9, opacity: 1 }], { duration: 700, delay: i * 80, easing: 'ease-out', fill: 'forwards' }));
    bar.animate([{ stroke: '#FFC531' }, { stroke: '#FFF6D6' }], { duration: 1200, fill: 'forwards' });
    await wait(2600);
  };

  // la lumière s'éteint, le logo reprend ses couleurs
  const lightOff = async () => {
    const svg = svgEl(), la = svg.querySelector('.l-a'), lb = svg.querySelector('.l-b');
    glow.getAnimations().forEach(x => x.cancel());
    glow.animate([{ opacity: 1, transform: 'scale(1.9)' }, { opacity: 0, transform: 'scale(1)' }], { duration: 700, fill: 'forwards' });
    hlGlow.getAnimations().forEach(x => x.cancel());
    hlGlow.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: 'forwards' });
    svg.getAnimations().forEach(x => { if (x.effect && x.effect.target === svg && !x.animationName) x.cancel(); });
    la.getAnimations().forEach(x => { if (!x.animationName) x.cancel(); });
    lb.getAnimations().forEach(x => { if (!x.animationName) x.cancel(); });
    la.animate([{ stroke: Y }, { stroke: V }], { duration: 700 });
    lb.animate([{ stroke: Y }, { stroke: C }], { duration: 700 });
    svg.querySelectorAll('.l-ray').forEach(r => { r.getAnimations().forEach(x => x.cancel()); r.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }); });
    await wait(900);
  };

  const swimAway = async () => {
    const svg = svgEl();
    const sr = stageEl.getBoundingClientRect(), lr = svg.getBoundingClientRect();
    const cx = lr.left + lr.width / 2 - sr.left, cy = lr.top + lr.height / 2 - sr.top;
    school.style.left = `${cx}px`; school.style.top = `${cy}px`;
    const away = cx + lr.width + 80;
    await wrap.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-80deg) scale(.9)' }],
      { duration: 700, delay: 250, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' }).finished;
    const swim = wrap.animate([
      { transform: 'translateX(0) rotate(-80deg) scale(.9)' },
      { transform: `translateX(${-away * .35}px) translateY(-14px) rotate(-74deg) scale(.9)` },
      { transform: `translateX(${-away * .7}px) translateY(10px) rotate(-86deg) scale(.9)` },
      { transform: `translateX(${-away}px) translateY(-6px) rotate(-78deg) scale(.9)` }],
      { duration: 3200, easing: 'ease-in', fill: 'forwards' });
    school.querySelectorAll('.hf').forEach((f, i) => {
      const dist = sr.width / 2 + away + 500;
      f.animate([
        { opacity: 0, transform: 'translateX(320px) rotate(-80deg)' },
        { opacity: 1, offset: .15, transform: `translateX(${320 - dist * .15}px) translateY(-6px) rotate(-74deg)` },
        { opacity: 1, offset: .6, transform: `translateX(${320 - dist * .6}px) translateY(6px) rotate(-86deg)` },
        { opacity: 0, transform: `translateX(${320 - dist}px) rotate(-80deg)` }],
        { duration: 3700, delay: 120 + i * 70, easing: 'linear', fill: 'both' });
    });
    await swim.finished;
    await wait(2400);
  };

  const comeBack = async () => {
    wrap.getAnimations().forEach(a => a.cancel());
    const fresh = svgEl().cloneNode(true); svgEl().replaceWith(fresh);   // se redessine
    wrap.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    await wait(2900);
  };

  const cycle = async () => {
    await introDone;
    await wait(3200);                 // le premier dessin
    for (;;) {
      if (document.hidden) { await wait(1000); continue; }
      await lightUp();
      await lightOff();
      await swimAway();
      await comeBack();
      await wait(5000);               // l'ampoule reste un moment au repos
    }
  };
  cycle();
}

// De temps en temps, un petit poisson (ou un petit banc) traverse la page
if (!reduce && document.body.animate) {
  const sea = document.createElement('div'); sea.className = 'drift-sea'; sea.setAttribute('aria-hidden', 'true'); document.body.append(sea);
  const FA = 'M50 12 C 24 12, 14 40, 26 56 C 36 68, 46 72, 67 97', FB = 'M50 12 C 76 12, 86 40, 74 56 C 64 68, 54 72, 38 90';
  const fishSvg = (size, a, b) => `<svg width="${size}" height="${size}" viewBox="-10 -10 120 124"><g transform="rotate(10 50 52)"><g transform="translate(0 6)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${FA}" stroke="${a}" stroke-width="11"/><path d="${FB}" stroke="${b}" stroke-width="11" stroke-opacity=".9"/><path d="M40 38 L60 38" stroke="#FFC531" stroke-width="8"/></g></g></svg>`;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const spawn = () => {
    if (document.hidden) return;
    const n = Math.random() < .5 ? 3 : 7;
    const y0 = rnd(.15, .85) * innerHeight, dur = rnd(9000, 14000), W = innerWidth;
    for (let i = 0; i < n; i++) {
      const f = document.createElement('div'); f.className = 'drift';
      const size = i === 0 ? rnd(32, 44) : rnd(18, 30), swap = Math.random() < .4;
      f.innerHTML = fishSvg(size, swap ? '#22C3E6' : '#6D4AFF', swap ? '#6D4AFF' : '#22C3E6');
      sea.append(f);
      const dy = i === 0 ? 0 : rnd(-60, 60), lag = i * rnd(250, 500), y = y0 + dy, wav = rnd(10, 26);
      const a = f.animate([
        { transform: `translate(${W + 40}px, ${y}px) rotate(-80deg)` },
        { transform: `translate(${W * .66}px, ${y - wav}px) rotate(-74deg)`, offset: .33 },
        { transform: `translate(${W * .33}px, ${y + wav}px) rotate(-86deg)`, offset: .66 },
        { transform: `translate(-80px, ${y}px) rotate(-80deg)` }],
        { duration: dur + i * 300, delay: lag, easing: 'linear', fill: 'both' });
      a.finished.then(() => f.remove());
    }
  };
  const loop = () => { spawn(); setTimeout(loop, rnd(14000, 26000)); };
  introDone.then(() => setTimeout(loop, rnd(6000, 10000)));
}

// Formulaire bénévole en trois étapes
document.querySelectorAll('form.wizard').forEach(form => {
  const steps = [...form.querySelectorAll('.wz')], marks = [...form.querySelectorAll('.wz-steps li')];
  form.classList.add('wz-on');
  let cur = 0;
  const show = i => {
    cur = i;
    steps.forEach((s, k) => s.hidden = k !== i);
    marks.forEach((m, k) => { m.classList.toggle('on', k <= i); });
    const first = steps[i].querySelector('input:not(.hp), select, textarea');
    if (first) first.focus({ preventScroll: true });
    form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };
  const valid = s => {
    const fields = [...s.querySelectorAll('input, select, textarea')].filter(f => !f.classList.contains('hp'));
    for (const f of fields) if (!f.checkValidity()) { f.reportValidity(); return false; }
    return true;
  };
  form.querySelectorAll('.wz-next').forEach(b => b.addEventListener('click', () => { if (valid(steps[cur])) show(cur + 1); }));
  form.querySelectorAll('.wz-prev').forEach(b => b.addEventListener('click', () => show(cur - 1)));
  // le consentement « données sensibles » n'est demandé que si l'église ou la motivation est renseignée
  const sens = [...form.querySelectorAll('[data-sensitive]')], box = form.querySelector('[name="ok-sensible"]');
  const upd = () => { const any = sens.some(f => f.value.trim()); box.required = any; box.closest('label').classList.toggle('needed', any); };
  sens.forEach(f => f.addEventListener('input', upd)); upd();
  form.addEventListener('submit', e => { if (!valid(steps[cur])) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  steps.forEach((s, k) => s.hidden = k !== 0);
});

// Montants du don : une explication par palier
const note = document.getElementById('don-note');
if (note) document.querySelectorAll('.don-amounts input').forEach(r => r.addEventListener('change', () => { note.textContent = r.dataset.note; }));

// Filtres des actualités
const chips = document.querySelectorAll('.chip[data-f]');
if (chips.length) {
  const cards = document.querySelectorAll('.posts-grid .post-card'), empty = document.querySelector('.posts-grid .empty');
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.classList.toggle('on', x === c));
    let n = 0;
    cards.forEach(card => { const ok = !c.dataset.f || card.dataset.cat === c.dataset.f; card.hidden = !ok; n += ok; });
    if (empty) empty.hidden = n > 0;
  }));
}

// Boutons de partage
document.querySelectorAll('.share').forEach(box => {
  const url = encodeURIComponent(location.href), t = encodeURIComponent(box.dataset.title);
  const links = { whatsapp: `https://wa.me/?text=${t}%20${url}`, facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`, linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` };
  box.querySelectorAll('a.sh').forEach(a => { a.href = links[a.dataset.net]; a.target = '_blank'; a.rel = 'noopener'; });
  const cp = box.querySelector('[data-net="copy"]');
  cp.addEventListener('click', async () => { try { await navigator.clipboard.writeText(location.href); cp.textContent = 'Lien copié'; } catch (e) { cp.textContent = location.href; } });
});

// Contact : église ou particulier
const tabs = document.querySelectorAll('.tab[data-mode]');
if (tabs.length) {
  const po = document.querySelector('.partner-only'), pe = document.querySelector('.person-only');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => { const on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
    const partner = t.dataset.mode === 'partner';
    po.hidden = !partner; pe.hidden = partner;
    po.querySelector('[name="nom"]').required = partner; pe.querySelector('[name="nom-p"]').required = !partner;
  }));
}

// Ampoule qui s'allume en boucle (page bénévole)
document.querySelectorAll('.bulb-loop').forEach(box => {
  if (reduce || !box.animate) return;
  const svg = box.querySelector('svg'), g = box.querySelector('.bulb-glow');
  const la = svg.querySelector('.l-a'), lb = svg.querySelector('.l-b'), bar = svg.querySelector('.l-bar'), rays = [...svg.querySelectorAll('.l-ray')];
  const Y = '#FFC531', V = '#6D4AFF', C = '#22C3E6';
  const flick = [0, 1, 0, 0, 1, 0, .4, 1, .3, 1, 1], offs = [0, .08, .12, .2, .26, .3, .4, .46, .5, .6, 1];
  const st = { easing: 'steps(1, end)' };
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const once = async () => {
    const o = { duration: 2400, fill: 'forwards' };
    const A = [
      la.animate(flick.map((k, i) => ({ stroke: k > .5 ? Y : V, offset: offs[i], ...st })), o),
      lb.animate(flick.map((k, i) => ({ stroke: k > .5 ? Y : C, offset: offs[i], ...st })), o),
      g.animate(flick.map((k, i) => ({ opacity: k * .9, offset: offs[i], ...st })), o),
      ...rays.map(r => r.animate(flick.map((k, i) => ({ opacity: .25 + k * .75, offset: offs[i], ...st })), o)),
    ];
    await pause(2400);
    A.push(g.animate([{ opacity: .9, transform: 'scale(1)' }, { opacity: 1, transform: 'scale(1.7)' }], { duration: 1200, easing: 'ease-out', fill: 'forwards' }));
    A.push(...rays.map((r, i) => r.animate([{ strokeWidth: 6 }, { strokeWidth: 9 }], { duration: 600, delay: i * 80, fill: 'forwards' })));
    await pause(3000);
    A.forEach(x => x.cancel());
    la.animate([{ stroke: Y }, { stroke: V }], { duration: 700 });
    lb.animate([{ stroke: Y }, { stroke: C }], { duration: 700 });
    g.animate([{ opacity: 1, transform: 'scale(1.7)' }, { opacity: 0, transform: 'scale(1)' }], { duration: 700 });
  };
  (async () => { await pause(3000); for (;;) { if (!document.hidden) await once(); await pause(6000); } })();
});
