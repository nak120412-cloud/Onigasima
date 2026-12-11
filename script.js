const navigation = document.querySelector('#site-nav');
const navigationButton = document.querySelector('.nav-toggle');
const compact = window.matchMedia('(max-width: 760px)');

function setNavigation(open) {
  navigationButton.hidden = !compact.matches;
  navigation.hidden = compact.matches && !open;
  navigationButton.setAttribute('aria-expanded', String(compact.matches && open));
}

document.documentElement.classList.add('js-nav');
setNavigation(false);
compact.addEventListener('change', () => setNavigation(false));
navigationButton.addEventListener('click', () => setNavigation(navigation.hidden));
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (compact.matches && link) {
    const target = document.querySelector(link.hash);
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    setNavigation(false);
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigationButton.getAttribute('aria-expanded') === 'true') {
    setNavigation(false);
    navigationButton.focus();
  }
});

const menuSwitch = document.querySelector('.menu-switch');
const menuButtons = Array.from(menuSwitch.querySelectorAll('button'));

function showMenu(panelId) {
  menuButtons.forEach((button) => {
    const id = button.getAttribute('aria-controls');
    button.setAttribute('aria-pressed', String(id === panelId));
    document.getElementById(id).hidden = id !== panelId;
  });
}

function showLinkedMenu() {
  const target = document.getElementById(window.location.hash.slice(1));
  const panel = target?.closest('.menu-panel');
  if (panel) showMenu(panel.id);
}

showMenu('food-menu');
showLinkedMenu();
menuSwitch.hidden = false;
menuSwitch.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) showMenu(button.getAttribute('aria-controls'));
});
window.addEventListener('hashchange', showLinkedMenu);

const filterGroup = document.querySelector('#food-menu .filters');
const filterButtons = Array.from(filterGroup.querySelectorAll('button'));
const menuItems = Array.from(document.querySelectorAll('[data-category]'));
filterGroup.hidden = false;
filterGroup.addEventListener('click', (event) => {
  const selected = event.target.closest('[data-filter]');
  if (!selected) return;

  const category = selected.dataset.filter;
  filterButtons.forEach((button) => button.setAttribute('aria-pressed', String(button === selected)));
  menuItems.forEach((item) => {
    item.hidden = category !== 'all' && item.dataset.category !== category;
  });
  const count = menuItems.filter((item) => !item.hidden).length;
  document.querySelector('#filter-status').textContent = `${selected.textContent}のメニューを${count}件表示しています。`;
});

const demoContent = {
  reservation: ['電話予約', '制作サンプルのため、予約は受け付けていません。電話は発信されません。'],
  contact: ['電話でお問い合わせ', '制作サンプルのため、お問い合わせ先はありません。電話は発信されません。'],
  instagram: ['Instagram', '制作サンプルのため、公式 Instagram アカウントはありません。']
};
const dialog = document.querySelector('#demo-dialog');

if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('[data-demo]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const [title, message] = demoContent[link.dataset.demo];
      document.querySelector('#demo-title').textContent = title;
      document.querySelector('#demo-message').textContent = message;
      dialog.showModal();
    });
  });
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.06 });
  document.querySelectorAll('[data-reveal]').forEach((element) => {
    element.classList.add('pending');
    observer.observe(element);
  });
}
