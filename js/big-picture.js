import {openModal, closeModal} from './modal.js';

const COMMENTS_PER_BATCH = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const commentsShownCount = bigPicture.querySelector('.comments-shown-count');
const commentsList = bigPicture.querySelector('.social__comments');
const pictureCaption = bigPicture.querySelector('.social__caption');
const commentTemplate = commentsList.querySelector('.social__comment');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];
let shownComments = 0;

const createComment = (comment) => {
  const item = commentTemplate.cloneNode(true);
  const avatar = item.querySelector('.social__picture');
  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  item.querySelector('.social__text').textContent = comment.message;
  return item;
};

const renderNextComments = () => {
  const nextComments = currentComments.slice(
    shownComments,
    shownComments + COMMENTS_PER_BATCH
  );
  commentsList.append(...nextComments.map(createComment));
  shownComments += nextComments.length;
  commentsShownCount.textContent = shownComments;
  commentsLoader.classList.toggle('hidden', shownComments >= currentComments.length);
};

const onCommentsLoaderClick = () => renderNextComments();

const closeBigPicture = () => {
  closeModal(bigPicture, onDocumentKeydown);
  closeButton.removeEventListener('click', onCloseButtonClick);
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);
};

function onCloseButtonClick() {
  closeBigPicture();
}

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    closeBigPicture();
  }
}

const showBigPicture = (photo) => {
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  likesCount.textContent = photo.likes;
  pictureCaption.textContent = photo.description;

  currentComments = photo.comments;
  shownComments = 0;
  commentsCount.textContent = currentComments.length;
  commentsList.replaceChildren();
  renderNextComments();

  closeButton.addEventListener('click', onCloseButtonClick);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
  openModal(bigPicture, onDocumentKeydown);
};

export {showBigPicture};
