const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const form = document.querySelector('.img-upload__form');
const preview = form.querySelector('.img-upload__preview img');
const scaleInput = form.querySelector('.scale__control--value');
const smallerButton = form.querySelector('.scale__control--smaller');
const biggerButton = form.querySelector('.scale__control--bigger');

let currentScale = MAX_SCALE;

const setScale = (value) => {
  currentScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
  scaleInput.value = `${currentScale}%`;
  preview.style.transform = `scale(${currentScale / 100})`;
};

smallerButton.addEventListener('click', () => {
  setScale(currentScale - SCALE_STEP);
});

biggerButton.addEventListener('click', () => {
  setScale(currentScale + SCALE_STEP);
});

form.addEventListener('reset', () => {
  setScale(MAX_SCALE);
});

setScale(MAX_SCALE);
const effectSettings = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const sliderElement = form.querySelector('.effect-level__slider');
const sliderContainer = form.querySelector('.img-upload__effect-level');
const effectValue = form.querySelector('.effect-level__value');

let activeEffect = 'none';

const slider = window.noUiSlider.create(sliderElement, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
});

slider.on('update', (values) => {
  const settings = effectSettings[activeEffect];

  if (settings) {
    const value = Number(values[0]);
    effectValue.value = value;
    preview.style.filter = `${settings.filter}(${value}${settings.unit})`;
  }
});

const selectEffect = (effect) => {
  activeEffect = effect;
  sliderContainer.classList.toggle('hidden', effect === 'none');

  if (effect === 'none') {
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

form.addEventListener('change', (evt) => {
  if (evt.target.matches('.effects__radio')) {
    selectEffect(evt.target.value);
  }
});

form.addEventListener('reset', () => {
  selectEffect('none');
});

selectEffect('none');
