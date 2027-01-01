function ShowAboutTab({ body, content }) {
  body.classList.add('about-tab');

  const aboutPage = document.createElement('main');
  aboutPage.classList.add('about-page');
  content.appendChild(aboutPage);

  const aboutContent = document.createElement('section');
  aboutContent.classList.add('about-content');
  aboutPage.appendChild(aboutContent);

  const eyebrow = document.createElement('p');
  eyebrow.classList.add('about-eyebrow');
  eyebrow.textContent = 'Our story';
  aboutContent.appendChild(eyebrow);

  const title = document.createElement('h1');
  title.classList.add('about-title');
  title.textContent = 'About Atmosphere';
  aboutContent.appendChild(title);

  const description = document.createElement('p');
  description.classList.add('about-description');
  description.textContent =
    'Atmosphere brings the rich flavors of Indonesian cuisine together with the calm beauty of nature. We prepare every dish with fresh ingredients and thoughtful care, creating a warm place to slow down and enjoy good food.';
  aboutContent.appendChild(description);
}

module.exports = { ShowAboutTab };