import {getPictures} from './api.js';
import {renderPictures} from './pictures.js';
import {initFilters} from './filters.js';
import './upload-form.js';

const loadError = document.querySelector('.pictures-error');

const showLoadError = () => {
  loadError.classList.remove('hidden');
};

getPictures()
  .then((pictures) => {
    renderPictures(pictures);
    initFilters(pictures);
  })
  .catch(showLoadError);
