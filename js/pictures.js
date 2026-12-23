import {showBigPicture} from './big-picture.js';

const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

const createThumbnail = (photo) => {
  const thumbnail = pictureTemplate.cloneNode(true);
  const image = thumbnail.querySelector('.picture__img');
  image.src = photo.url;
  image.alt = photo.description;
  thumbnail.querySelector('.picture__likes').textContent = photo.likes;
  thumbnail.querySelector('.picture__comments').textContent = photo.comments.length;

  const onThumbnailClick = (evt) => {
    evt.preventDefault();
    showBigPicture(photo);
  };

  thumbnail.addEventListener('click', onThumbnailClick);
  return thumbnail;
};

const renderPictures = (photos) => {
  picturesContainer.querySelectorAll('.picture').forEach((picture) => picture.remove());
  picturesContainer.append(...photos.map(createThumbnail));
};

const showGalleryError = () => {
  const message = document.createElement('p');
  message.classList.add('gallery-error');
  message.setAttribute('role', 'alert');
  message.textContent = 'Не удалось загрузить фотографии. Обновите страницу.';
  picturesContainer.before(message);
};

export {renderPictures, showGalleryError};
