import {renderPictures} from './pictures.js';

const RANDOM_PHOTO_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');
const filterForm = filters.querySelector('.img-filters__form');
let activeButton = filterForm.querySelector(`.${ACTIVE_CLASS}`);
let galleryPhotos = [];
let discussedPhotos = [];
let timeoutId;

const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();
  const count = Math.min(RANDOM_PHOTO_COUNT, photos.length);

  for (let i = 0; i < count; i++) {
    const randomIndex = i + Math.floor(Math.random() * (photos.length - i));
    [shuffledPhotos[i], shuffledPhotos[randomIndex]] = [shuffledPhotos[randomIndex], shuffledPhotos[i]];
  }

  return shuffledPhotos.slice(0, count);
};

const getFilteredPhotos = () => {
  switch (activeButton.id) {
    case 'filter-random':
      return getRandomPhotos(galleryPhotos);
    case 'filter-discussed':
      return discussedPhotos;
    default:
      return galleryPhotos;
  }
};

const onFilterFormClick = (evt) => {
  const button = evt.target.closest('.img-filters__button');
  if (!button) {
    return;
  }

  activeButton.classList.remove(ACTIVE_CLASS);
  activeButton = button;
  activeButton.classList.add(ACTIVE_CLASS);

  clearTimeout(timeoutId);
  timeoutId = setTimeout(() => {
    renderPictures(getFilteredPhotos());
  }, RENDER_DELAY);
};

const initFilters = (photos) => {
  galleryPhotos = photos;
  discussedPhotos = photos.slice().sort((first, second) => second.comments.length - first.comments.length);
  filters.classList.remove('img-filters--inactive');
};

filterForm.addEventListener('click', onFilterFormClick);

export {initFilters};
