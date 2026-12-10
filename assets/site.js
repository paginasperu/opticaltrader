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
