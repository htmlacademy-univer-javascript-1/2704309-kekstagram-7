import {renderPictures} from './pictures.js';

const RANDOM_PHOTO_COUNT = 10;
const RENDER_DELAY = 500;

const filters = document.querySelector('.img-filters');
const filterForm = filters.querySelector('.img-filters__form');

const getRandomPhotos = (photos) => {
  const shuffled = photos.slice();

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, RANDOM_PHOTO_COUNT);
};

const getFilteredPhotos = (photos, filterId) => {
  switch (filterId) {
    case 'filter-random':
      return getRandomPhotos(photos);
    case 'filter-discussed':
      return photos.slice().sort((first, second) => second.comments.length - first.comments.length);
    default:
      return photos;
  }
};

const initFilters = (photos) => {
  let timeoutId;

  filterForm.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (!button) {
      return;
    }

    filterForm.querySelector('.img-filters__button--active')
      .classList.remove('img-filters__button--active');
    button.classList.add('img-filters__button--active');

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      renderPictures(getFilteredPhotos(photos, button.id));
    }, RENDER_DELAY);
  });

  filters.classList.remove('img-filters--inactive');
};

export {initFilters};
