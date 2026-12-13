const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');

const showMessage = (template) => {
  const message = template.cloneNode(true);
  const button = message.querySelector('button');
  const previousFocus = document.activeElement;
  const controller = new AbortController();

  const closeMessage = () => {
    controller.abort();
    message.remove();
    previousFocus.focus();
  };

  const onMessageKeydown = (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      closeMessage();
    }
  };

  const onMessageClick = (event) => {
    if (event.target === message || event.target === button) {
      closeMessage();
    }
  };

  message.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onMessageKeydown, {capture: true, signal: controller.signal});
  document.body.append(message);
  button.focus();
};

const showSuccessMessage = () => showMessage(successTemplate);
const showErrorMessage = () => showMessage(errorTemplate);

export {showSuccessMessage, showErrorMessage};
