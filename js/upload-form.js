import {sendPhoto} from './api.js';
import {form, preview, resetEditor} from './image-editor.js';
import {showMessage} from './messages.js';
import {openModal, closeModal} from './modal.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]{1,19}$/u;
const IMAGE_ERROR = 'Выберите файл с изображением, которое можно открыть.';

const fileInput = form.querySelector('.img-upload__input');
const effectPreviews = form.querySelectorAll('.effects__preview');
const defaultPreview = preview.src;
const overlay = form.querySelector('.img-upload__overlay');
const hashtagInput = form.querySelector('.text__hashtags');
const description = form.querySelector('.text__description');
const submitButton = form.querySelector('#upload-submit');
const cancelButton = form.querySelector('#upload-cancel');

let previewUrl = null;
let hashtagError = '';

const pristine = new window.Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
}, false);

const getHashtagError = (value) => {
  const tags = value.toLowerCase().split(' ').filter(Boolean);
  if (tags.length > MAX_HASHTAGS) {
    return 'Можно указать не больше пяти хэш-тегов.';
  }
  if (!tags.every((tag) => HASHTAG_PATTERN.test(tag))) {
    return 'После # укажите от 1 до 19 букв или цифр. Разделяйте хэш-теги пробелами.';
  }
  if (new Set(tags).size !== tags.length) {
    return 'Хэш-теги не должны повторяться.';
  }
  return '';
};

const validateHashtags = (value) => {
  hashtagError = getHashtagError(value);
  return !hashtagError;
};

pristine.addValidator(hashtagInput, validateHashtags, () => hashtagError);
pristine.addValidator(
  description,
  (value) => value.length <= MAX_COMMENT_LENGTH,
  'Комментарий не должен быть длиннее 140 символов.'
);

const onDocumentKeydown = (evt) => {
  if (
    evt.key === 'Escape' &&
    !submitButton.disabled &&
    evt.target !== hashtagInput &&
    evt.target !== description
  ) {
    form.reset();
  }
};

const onPreviewError = () => {
  form.reset();
  showMessage('error', IMAGE_ERROR);
};

const releasePreview = () => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }
};

const onFormReset = () => {
  preview.removeEventListener('error', onPreviewError);
  preview.src = defaultPreview;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.removeProperty('background-image');
  });

  releasePreview();
  pristine.reset();
  resetEditor();
  closeModal(overlay, onDocumentKeydown);
};

const onFileInputChange = () => {
  const file = fileInput.files[0];
  if (!file) {
    return;
  }
  if (file.type && !file.type.startsWith('image/')) {
    onPreviewError();
    return;
  }

  releasePreview();
  previewUrl = URL.createObjectURL(file);
  preview.addEventListener('error', onPreviewError);
  preview.src = previewUrl;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${previewUrl}")`;
  });

  openModal(overlay, onDocumentKeydown);
};

const setFormPending = (isPending) => {
  submitButton.disabled = isPending;
  cancelButton.disabled = isPending;
  fileInput.disabled = isPending;
};

const onFormSubmit = async (evt) => {
  evt.preventDefault();

  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  pristine.reset();
  const formData = new FormData(form);
  setFormPending(true);

  try {
    await sendPhoto(formData);
    form.reset();
    showMessage('success');
  } catch (error) {
    showMessage('error');
  } finally {
    setFormPending(false);
  }
};

fileInput.addEventListener('change', onFileInputChange);
form.addEventListener('reset', onFormReset);
form.addEventListener('submit', onFormSubmit);
