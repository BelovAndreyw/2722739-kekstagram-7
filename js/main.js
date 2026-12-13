import {getPictures} from './api.js';
import {renderPictures} from './pictures.js';
import './upload-form.js';

const loadError = document.querySelector('.pictures-error');

const showLoadError = () => {
  loadError.classList.remove('hidden');
};

getPictures()
  .then(renderPictures)
  .catch(showLoadError);
