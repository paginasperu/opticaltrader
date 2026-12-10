const mobile = document.querySelector('#ast-mobile-header');
const toggle = mobile?.querySelector('.menu-toggle');
const menu = mobile?.querySelector('.ast-mobile-header-content');

if (toggle && menu) {
  menu.id = 'opticaltrader-mobile-menu';
  toggle.setAttribute('aria-controls', menu.id);
  const setOpen = (open) => {
    toggle.classList.toggle('toggled', open);
    toggle.setAttribute('aria-expanded', String(open));
    menu.style.display = open ? 'block' : '';
  };
  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  mobile.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

const scrollTopButton = document.querySelector('#ast-scroll-top');

if (scrollTopButton) {
  scrollTopButton.setAttribute('role', 'button');
  scrollTopButton.setAttribute('aria-label', 'Volver arriba');

  const updateScrollTopButton = () => {
    scrollTopButton.style.display = window.scrollY > 300 ? 'block' : 'none';
  };
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  window.addEventListener('scroll', updateScrollTopButton, { passive: true });
  window.addEventListener('pageshow', updateScrollTopButton);
  scrollTopButton.addEventListener('click', scrollToTop);
  scrollTopButton.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      scrollToTop();
    }
  });
  updateScrollTopButton();
}
