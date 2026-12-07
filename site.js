document.documentElement.classList.add('js');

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
      : local.includes(p.dataset.id) ? 'Tout près de notre premier foyer. Ton église peut être parmi les premières partenaires.'
      : "Pas encore d'équipe ici. Et si c'était toi qui allumais la lumière dans ton département ?";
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
    dots.innerHTML = '<span></span>'.repeat(Math.min(n, 60));
  };
  range.addEventListener('input', upd); upd();
}

// Barre d'action qui apparaît après le haut de page
const sticky = document.getElementById('sticky-cta'), stage = document.querySelector('.stage');
if (sticky && stage && 'IntersectionObserver' in window) {
  new IntersectionObserver(es => sticky.classList.toggle('show', !es[0].isIntersecting)).observe(stage);
}

// Le logo devient poisson et part vers la gauche, suivi du banc
const wrap = document.querySelector('.logo-wrap'), school = document.querySelector('.hero-school'), stageEl = document.querySelector('.stage');
if (wrap && school && stageEl && !reduce && wrap.animate) {
  const run = () => {
    const svg = wrap.querySelector('svg');
    const sr = stageEl.getBoundingClientRect(), lr = svg.getBoundingClientRect();
    const cx = lr.left + lr.width / 2 - sr.left, cy = lr.top + lr.height / 2 - sr.top;
    school.style.left = `${cx}px`; school.style.top = `${cy}px`;
    const away = cx + lr.width + 80;               // distance pour sortir à gauche
    const rays = svg.querySelectorAll('.l-ray');
    rays.forEach(r => r.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }));
    // 1. l'ampoule se couche : tête vers la gauche, c'est un poisson
    const turn = wrap.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-80deg) scale(.9)' }],
      { duration: 700, delay: 200, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' });
    turn.finished.then(() => {
      // 2. il nage vers la gauche en ondulant
      const swim = wrap.animate([
        { transform: 'translateX(0) rotate(-80deg) scale(.9)' },
        { transform: `translateX(${-away * .35}px) translateY(-14px) rotate(-74deg) scale(.9)` },
        { transform: `translateX(${-away * .7}px) translateY(10px) rotate(-86deg) scale(.9)` },
        { transform: `translateX(${-away}px) translateY(-6px) rotate(-78deg) scale(.9)` }],
        { duration: 3200, easing: 'ease-in', fill: 'forwards' });
      // 3. les petits poissons arrivent de la droite et le suivent
      school.querySelectorAll('.hf').forEach((f, i) => {
        const dist = sr.width / 2 + away + 500, d = 120 + i * 70;
        f.animate([
          { opacity: 0, transform: 'translateX(320px) rotate(-80deg)' },
          { opacity: 1, offset: .15, transform: `translateX(${320 - dist * .15}px) translateY(-6px) rotate(-74deg)` },
          { opacity: 1, offset: .6, transform: `translateX(${320 - dist * .6}px) translateY(6px) rotate(-86deg)` },
          { opacity: 0, transform: `translateX(${320 - dist}px) rotate(-80deg)` }],
          { duration: 3700, delay: d, easing: 'linear', fill: 'both' });
      });
      return swim.finished;
    }).then(() => new Promise(r => setTimeout(r, 2600))).then(() => {
      // 4. l'ampoule revient et se redessine
      wrap.getAnimations().forEach(a => a.cancel());
      rays.forEach(r => r.getAnimations().forEach(a => a.cancel()));
      const fresh = svg.cloneNode(true); svg.replaceWith(fresh);
      wrap.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    });
  };
  setTimeout(run, 5200);
}
