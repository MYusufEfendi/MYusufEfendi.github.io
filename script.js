const translations = [...document.querySelectorAll('[data-en]')];
const buttons = document.querySelectorAll('.languages button');
for (const node of translations) node.dataset.id = node.textContent;

function setLanguage(lang) {
  document.documentElement.lang = lang;
  for (const node of translations) node.textContent = node.dataset[lang];
  for (const button of buttons) button.setAttribute('aria-pressed', button.lang === lang);
}

let initial = navigator.language.startsWith('id') ? 'id' : 'en';
try {
  const saved = localStorage.getItem('yusufspace_lang');
  if (saved === 'en' || saved === 'id') initial = saved;
} catch { /* Storage is optional in private browsing. */ }
setLanguage(initial);
for (const button of buttons) {
  button.onclick = () => {
    setLanguage(button.lang);
    try { localStorage.setItem('yusufspace_lang', button.lang); } catch { /* Session only. */ }
  };
}

const progress = document.querySelector('.scroll-progress');
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
};
addEventListener('scroll', updateProgress, { passive: true });
addEventListener('resize', updateProgress);
updateProgress();

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const targets = [...document.querySelectorAll('h2, .feature-case img, article.split img, .product, .timeline li')];
  for (const el of targets) el.dataset.reveal = el.matches('img') ? 'media' : '';
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  targets.forEach(el => observer.observe(el));
}
