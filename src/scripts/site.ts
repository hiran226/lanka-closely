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

// Language switch: keep the visitor's filters (?province=, ?layer=) and place in the page
document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((a) =>
  a.addEventListener('click', () => {
    const base = a.getAttribute('href')!.split(/[?#]/)[0];
    a.href = base + location.search + location.hash;
  })
);

// Offline support
import { registerSW, initOfflineButtons } from './offline';
registerSW();
initOfflineButtons();

// Header: solid once the page scrolls. On the homepage it floats over the hero photo until then.
const header = document.querySelector<HTMLElement>('.site-head');
if (header) {
  const overlay = document.body.classList.contains('has-overlay') && header.hasAttribute('data-top');
  if (overlay) {
    const setH = () => root.style.setProperty('--head-h', `${header.offsetHeight}px`);
    setH();
    addEventListener('resize', setH);
    document.body.classList.add('overlay-ready');
  }
  const onScroll = () => {
    const top = window.scrollY < 24;
    header.classList.toggle('is-scrolled', !top);
    if (overlay) header.toggleAttribute('data-top', top);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Mobile menu
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
if (menuBtn && menu && header) {
  const setOpen = (open: boolean, focusBack = false) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    header.classList.toggle('menu-open', open);
    if (open) menu.querySelector<HTMLAnchorElement>('a')?.focus();
    else if (focusBack) menuBtn.focus();
  };
  menuBtn.addEventListener('click', () => setOpen(menu.hidden));
  menu.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setOpen(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setOpen(false, true); });
  document.addEventListener('click', (e) => { if (!menu.hidden && !header.contains(e.target as Node)) setOpen(false); });
  matchMedia('(min-width: 941px)').addEventListener('change', (m) => { if (m.matches) setOpen(false); });
}
