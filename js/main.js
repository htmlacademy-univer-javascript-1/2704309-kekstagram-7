import {getPhotos} from './api.js';
import {renderPictures} from './pictures.js';
import {showMessage} from './messages.js';
import './upload-form.js';
import './image-editor.js';

getPhotos()
  .then(renderPictures)
  .catch(() => showMessage('error', 'Не удалось загрузить фотографии. Обновите страницу.', 'Закрыть'));
