const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const checkResponse = (response) => {
  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }

  return response;
};

const getPictures = () => fetch(`${SERVER_URL}/data`)
  .then(checkResponse)
  .then((response) => response.json());

const sendPicture = (data, signal) => fetch(SERVER_URL, {
  method: 'POST',
  body: data,
  signal,
}).then(checkResponse);

export {getPictures, sendPicture};
