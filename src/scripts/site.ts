// Theme toggle: auto -> opposite of current -> back to auto
const root = document.documentElement;
const btn = document.querySelector<HTMLButtonElement>('.theme-btn');
function systemDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}
btn?.addEventListener('click', () => {
  const current = root.dataset.theme || (systemDark() ? 'dark' : 'light');
  const next = current === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('lc-theme', next); } catch {}
});

// Reveal on scroll
const els = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );
  els.forEach((el) => io.observe(el));
} else {
  els.forEach((el) => el.classList.add('is-in'));
}

// Offline support
import { registerSW, initOfflineButtons } from './offline';
registerSW();
initOfflineButtons();

// Back buttons: go back in history when the visitor came from this site, else follow the link to the parent page
const backLinks = document.querySelectorAll<HTMLAnchorElement>('[data-back]');
let cameFromHere = false;
try { cameFromHere = !!document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1; } catch {}
if (cameFromHere) {
  const t = document.querySelector('[data-back-text]');
  if (t) t.textContent = 'Back';
}
backLinks.forEach((a) =>
  a.addEventListener('click', (e) => {
    if (cameFromHere) { e.preventDefault(); history.back(); }
  })
);
const floatBtn = document.querySelector<HTMLElement>('.back-float');
if (floatBtn) {
  let on = false;
  const check = () => {
    const want = window.scrollY > 700;
    if (want !== on) { on = want; floatBtn.classList.toggle('is-on', on); floatBtn.tabIndex = on ? 0 : -1; }
  };
  addEventListener('scroll', check, { passive: true });
  check();
}
