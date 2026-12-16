const showMessage = (type, title, buttonText) => {
  const template = document.querySelector(`#${type}`);
  const message = template.content.firstElementChild.cloneNode(true);
  const button = message.querySelector('button');
  const previousFocus = document.activeElement;

  if (title) {
    message.querySelector('h2').textContent = title;
  }

  if (buttonText) {
    button.textContent = buttonText;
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

  button.addEventListener('click', closeMessage);

  message.addEventListener('click', (evt) => {
    if (evt.target === message) {
      closeMessage();
    }
  });

  document.body.append(message);
  document.addEventListener('keydown', onMessageKeydown, true);
  button.focus();
};

export {showMessage};
