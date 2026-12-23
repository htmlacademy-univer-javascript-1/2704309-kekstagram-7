import {getPhotos} from './api.js';
import {renderPictures, showGalleryError} from './pictures.js';
import {initFilters} from './filters.js';
import './upload-form.js';

getPhotos()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
  })
  .catch(showGalleryError);
