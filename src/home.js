function ShowHomeTab({ body, content, clearContent, showMenuTab }) {
  body.classList.add('home-tab');

  const homeContainer = document.createElement('div');
  homeContainer.classList.add('home-container');
  content.appendChild(homeContainer);

  const eyebrow = document.createElement('p');
  eyebrow.classList.add('home-eyebrow');
  eyebrow.textContent = 'A place where taste meets ambiance.';
  homeContainer.appendChild(eyebrow);

  const title = document.createElement('h1');
  title.classList.add('home-title');
  title.textContent = 'Atmosphere';
  homeContainer.appendChild(title);

  const p1 = document.createElement('p');
  p1.classList.add('home-description');
  const p2 = document.createElement('p');
  p2.classList.add('home-tagline');
  p1.textContent = 'A Place that brings you the best of both worlds.';
  p2.textContent = 'Taste the fusion of flavors in every bite.';
  homeContainer.appendChild(p1);
  homeContainer.appendChild(p2);

  const homeMenuBtn = document.createElement('button');
  homeMenuBtn.classList.add('home-menu-button');
  homeMenuBtn.textContent = 'See Menu';
  homeContainer.appendChild(homeMenuBtn);

  homeMenuBtn.addEventListener('click', () => {
    clearContent();
    showMenuTab();
  });
}

module.exports = { ShowHomeTab };