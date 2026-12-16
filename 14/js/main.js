import {getPhotos} from './api.js';
import {renderPictures} from './pictures.js';
import {initFilters} from './filters.js';
import {showMessage} from './messages.js';
import './upload-form.js';
import './image-editor.js';

getPhotos()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
  })
  .catch(() => showMessage('error', 'Не удалось загрузить фотографии. Обновите страницу.', 'Закрыть'));
