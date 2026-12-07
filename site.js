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
