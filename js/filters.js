import {renderPictures} from './pictures.js';
import {debounce} from './util.js';

const RANDOM_PICTURES_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');
const filterButtons = filters.querySelectorAll('.img-filters__button');
let activeButton = filters.querySelector('#filter-default');

const getRandomPictures = (pictures) => {
  const availablePictures = pictures.slice();
  const randomPictures = [];
  const count = Math.min(RANDOM_PICTURES_COUNT, pictures.length);

  for (let i = 0; i < count; i++) {
    const index = Math.floor(Math.random() * availablePictures.length);
    randomPictures.push(availablePictures[index]);
    availablePictures.splice(index, 1);
  }

  return randomPictures;
};

const initFilters = (pictures) => {
  const discussedPictures = pictures.slice().sort((a, b) => b.comments.length - a.comments.length);

  const updatePictures = debounce(() => {
    switch (activeButton.id) {
      case 'filter-random':
        renderPictures(getRandomPictures(pictures));
        break;
      case 'filter-discussed':
        renderPictures(discussedPictures);
        break;
      default:
        renderPictures(pictures);
    }
  }, RENDER_DELAY);

  const onFilterButtonClick = (event) => {
    activeButton.classList.remove(ACTIVE_CLASS);
    activeButton = event.currentTarget;
    activeButton.classList.add(ACTIVE_CLASS);
    updatePictures();
  };

  filterButtons.forEach((button) => button.addEventListener('click', onFilterButtonClick));
  filters.classList.remove('img-filters--inactive');
};

export {initFilters};
