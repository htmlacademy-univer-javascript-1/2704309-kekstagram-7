const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const ORIGINAL_EFFECT = 'none';

const effectSettings = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const form = document.querySelector('.img-upload__form');
const preview = form.querySelector('.img-upload__preview img');
const scaleInput = form.querySelector('.scale__control--value');
const smallerButton = form.querySelector('.scale__control--smaller');
const biggerButton = form.querySelector('.scale__control--bigger');
const sliderTrack = form.querySelector('.effect-level__slider');
const sliderContainer = form.querySelector('.img-upload__effect-level');
const effectValue = form.querySelector('.effect-level__value');

let currentScale = MAX_SCALE;
let activeEffect = ORIGINAL_EFFECT;

const setScale = (value) => {
  currentScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
  scaleInput.value = `${currentScale}%`;
  preview.style.transform = `scale(${currentScale / MAX_SCALE})`;
};

const slider = window.noUiSlider.create(sliderTrack, {
  range: { min: effectSettings.chrome.min, max: effectSettings.chrome.max },
  start: effectSettings.chrome.max,
  step: effectSettings.chrome.step,
  connect: 'lower',
});

const onSliderUpdate = (values) => {
  const settings = effectSettings[activeEffect];

  if (settings) {
    const value = Number(values[0]);
    effectValue.value = values[0];
    preview.style.filter = `${settings.filter}(${value}${settings.unit})`;
  }
};

const selectEffect = (effect) => {
  activeEffect = effect;
  sliderContainer.classList.toggle('hidden', effect === ORIGINAL_EFFECT);

  if (effect === ORIGINAL_EFFECT) {
    preview.style.filter = '';
    effectValue.value = '';
    return;
  }

  const settings = effectSettings[effect];
  slider.updateOptions({
    range: { min: settings.min, max: settings.max },
    step: settings.step,
    start: settings.max,
  });
};

const onFormChange = (evt) => {
  if (evt.target.matches('.effects__radio')) {
    selectEffect(evt.target.value);
  }
};

const resetEditor = () => {
  setScale(MAX_SCALE);
  selectEffect(ORIGINAL_EFFECT);
};

const onSmallerButtonClick = () => setScale(currentScale - SCALE_STEP);
const onBiggerButtonClick = () => setScale(currentScale + SCALE_STEP);

smallerButton.addEventListener('click', onSmallerButtonClick);
biggerButton.addEventListener('click', onBiggerButtonClick);
slider.on('update', onSliderUpdate);
form.addEventListener('change', onFormChange);
resetEditor();

export {form, preview, resetEditor};
