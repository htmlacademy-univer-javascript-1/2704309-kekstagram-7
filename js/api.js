const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const request = async (url, options) => {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response;
};

const getPhotos = async () => {
  const response = await request(`${SERVER_URL}/data`);
  return response.json();
};

const sendPhoto = (formData) => request(SERVER_URL, {
  method: 'POST',
  body: formData,
});

export {getPhotos, sendPhoto};
