// 进度条 + 滚动显现 + 大纲高亮
const bar = document.querySelector('#progress i');
const navLinks = [...document.querySelectorAll('#outline a')];
const sections = navLinks
  .map(a => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

function onScroll() {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;

  let current = null;
  for (const s of sections) {
    if (s.getBoundingClientRect().top <= 160) current = s.id;
  }
  for (const a of navLinks) {
    a.classList.toggle('on', a.getAttribute('href') === `#${current}`);
  }
}
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => { onScroll(); ticking = false; });
    ticking = true;
  }
}, { passive: true });
onScroll();

// 滚动显现
const io = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  }
}, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('.rv').forEach(el => io.observe(el));
