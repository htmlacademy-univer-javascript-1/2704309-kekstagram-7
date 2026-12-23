const openModal = (modal, onKeydown) => {
  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onKeydown);
};

const closeModal = (modal, onKeydown) => {
  modal.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onKeydown);
};

export {openModal, closeModal};
