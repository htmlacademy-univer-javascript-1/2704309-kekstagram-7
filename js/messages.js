const templates = {
  error: document.querySelector('#error'),
  success: document.querySelector('#success'),
};

const showMessage = (type, title) => {
  const message = templates[type].content.firstElementChild.cloneNode(true);
  const button = message.querySelector('button');
  const previousFocus = document.activeElement;

  if (title) {
    message.querySelector('h2').textContent = title;
  }

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onMessageKeydown, true);
    previousFocus.focus();
  };

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  const onMessageClick = (evt) => {
    if (evt.target === message || evt.target === button) {
      closeMessage();
    }
  };

  message.addEventListener('click', onMessageClick);
  document.body.append(message);
  document.addEventListener('keydown', onMessageKeydown, true);
  button.focus();
};

export {showMessage};
