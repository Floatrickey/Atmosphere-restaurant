require('./style.css');

const { ShowHomeTab: renderHomeTab } = require('./home.js');
const { ShowMenuTab: renderMenuTab } = require('./menu.js');
const { ShowAboutTab: renderAboutTab } = require('./about.js');

const body = document.querySelector('body');
const content = document.querySelector('#content');
const nav = document.querySelector('nav');

function clearContent() {
  content.replaceChildren();
  body.removeAttribute('class');
}

function showMenuTab() {
  renderMenuTab({ body, content });
}

function showAboutTab() {
  renderAboutTab({ body, content });
}

function showHomeTab() {
  renderHomeTab({
    body,
    content,
    clearContent,
    showMenuTab,
  });
}

const tabRenderers = {
  'home-btn': showHomeTab,
  'menu-btn': showMenuTab,
  'about-btn': showAboutTab,
};

nav.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !nav.contains(link)) {
    return;
  }

  const renderTab = tabRenderers[link.getAttribute('href')];
  if (!renderTab) {
    return;
  }

  event.preventDefault();
  clearContent();
  renderTab();
});

showHomeTab();
