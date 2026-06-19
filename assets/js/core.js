const siteHeader = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-mobile');
const mainNav = document.querySelector('.main-nav');
const searchToggle = document.querySelector('.search-toggle');
const headerSearch = document.querySelector('.header-search');
const searchInput = document.querySelector('#site-search');
const deliveryDate = document.querySelector('#delivery-date');

const syncHeaderScrollState = () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 20);
};

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}

if (searchToggle && headerSearch) {
  searchToggle.addEventListener('click', () => {
    const isHidden = headerSearch.hasAttribute('hidden');

    if (isHidden) {
      headerSearch.removeAttribute('hidden');
      searchToggle.setAttribute('aria-expanded', 'true');
      requestAnimationFrame(() => searchInput?.focus());
      return;
    }

    headerSearch.setAttribute('hidden', '');
    searchToggle.setAttribute('aria-expanded', 'false');
  });
}

if (deliveryDate) {
  const eta = new Date();
  eta.setDate(eta.getDate() + 4);
  const formatted = eta.toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  deliveryDate.textContent = `il ${formatted}`;
}

syncHeaderScrollState();
window.addEventListener('scroll', syncHeaderScrollState, { passive: true });
