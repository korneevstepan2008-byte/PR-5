const nameInput = document.querySelector('#name');
const schoolSelect = document.querySelector('#school');
const cards = document.querySelector('#cards');
const empty = document.querySelector('#empty');

function createCard(character) {
  const card = document.createElement('article');
  card.className = 'card';

  if (character.image) {
    const img = document.createElement('img');
    img.src = character.image;
    img.alt = character.name;
    img.className = 'photo';
    img.loading = 'lazy';
    img.addEventListener('error', () => {
      const placeholder = document.createElement('div');
      placeholder.className = 'no-photo';
      placeholder.textContent = 'No image';
      img.replaceWith(placeholder);
    });
    card.append(img);
  } else {
    const placeholder = document.createElement('div');
    placeholder.className = 'no-photo';
    placeholder.textContent = 'No image';
    card.append(placeholder);
  }

  const details = document.createElement('div');
  details.className = 'details';
  const title = document.createElement('h2');
  title.textContent = character.name;
  details.append(title);

  const info = [
    'Actor: ' + (character.actor || '—'),
    'Gender: ' + (character.gender || '—'),
    'House: ' + (character.house || '—'),
    'Wand core: ' + (character.wand.core || '—'),
    'Alive: ' + (character.alive ? 'yes' : 'no')
  ];
  info.forEach(text => {
    const p = document.createElement('p');
    p.textContent = text;
    details.append(p);
  });

  card.append(details);
  return card;
}

function render() {
  const search = nameInput.value.trim().toLowerCase();
  const house = schoolSelect.value;

  const filtered = characters.filter(character => {
    const matchesName = character.name.toLowerCase().includes(search) ||
      character.actor.toLowerCase().includes(search);
    const matchesHouse = !house || character.house === house;
    return matchesName && matchesHouse;
  });

  cards.textContent = '';
  const fragment = document.createDocumentFragment();
  filtered.forEach(character => fragment.append(createCard(character)));
  cards.append(fragment);
  empty.hidden = filtered.length !== 0;
}

nameInput.addEventListener('input', render);
schoolSelect.addEventListener('change', render);
render();