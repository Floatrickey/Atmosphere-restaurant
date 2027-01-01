const friedRiceImage = require('./img/friedrice.jpg');
const sateImage = require('./img/sate.jpg');
const sotoImage = require('./img/soto.jpg');

const dishes = [
  {
    name: 'Fried Rice',
    image: friedRiceImage,
    description:
      'Wok-fried rice tossed with vegetables, egg, and aromatic spices for a comforting, savory meal.',
  },
  {
    name: 'Sate Ayam',
    image: sateImage,
    description:
      'Tender skewers grilled over an open flame and served with a rich, gently spiced peanut sauce.',
  },
  {
    name: 'Soto Ayam',
    image: sotoImage,
    description:
      'A fragrant Indonesian broth infused with herbs and spices, served warm with tender, hearty ingredients.',
  },
];

function ShowMenuTab({ body, content }) {
  body.classList.add('menu-tab');

  const menuPage = document.createElement('main');
  menuPage.classList.add('menu-page');
  content.appendChild(menuPage);

  const heading = document.createElement('section');
  heading.classList.add('menu-heading');

  const eyebrow = document.createElement('p');
  eyebrow.classList.add('menu-eyebrow');
  eyebrow.textContent = 'Made with care';
  heading.appendChild(eyebrow);

  const title = document.createElement('h1');
  title.classList.add('menu-title');
  title.textContent = 'Our Menu';
  heading.appendChild(title);

  const introduction = document.createElement('p');
  introduction.classList.add('menu-introduction');
  introduction.textContent =
    'Discover comforting Indonesian favorites, prepared with fragrant spices and fresh ingredients.';
  heading.appendChild(introduction);
  menuPage.appendChild(heading);

  const grid = document.createElement('div');
  grid.classList.add('menu-grid');

  dishes.forEach((dish) => {
    const card = document.createElement('article');
    card.classList.add('menu-card');

    const image = document.createElement('img');
    image.classList.add('menu-card-image');
    image.src = dish.image;
    image.alt = dish.name;
    image.loading = 'lazy';
    card.appendChild(image);

    const cardContent = document.createElement('div');
    cardContent.classList.add('menu-card-content');

    const name = document.createElement('h2');
    name.classList.add('menu-card-title');
    name.textContent = dish.name;
    cardContent.appendChild(name);

    const description = document.createElement('p');
    description.classList.add('menu-card-description');
    description.textContent = dish.description;
    cardContent.appendChild(description);

    card.appendChild(cardContent);
    grid.appendChild(card);
  });

  menuPage.appendChild(grid);
}

module.exports = { ShowMenuTab };