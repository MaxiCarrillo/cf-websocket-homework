const socket = io({
  auth: {
    token: 'ABC-123',
    name: localStorage.getItem('name') || 'Anonymous',
  },
});

const form = document.querySelector('form');
const input = document.querySelector('input');
const chatElement = document.querySelector('#chat');

const lblStatusOnline = document.querySelector('#status-online');
const lblStatusOffline = document.querySelector('#status-offline');

const usersUlElement = document.querySelector('ul');

const renderUsers = (users = []) => {
  usersUlElement.innerHTML = '';
  users.forEach((user) => {
    const li = document.createElement('li');
    li.innerText = user.name;
    usersUlElement.appendChild(li);
  });
};

const renderMessage = (payload) => {
  const { userId, message, name } = payload;

  const divElement = document.createElement('div');
  divElement.classList.add('message');

  if (userId !== socket.id) {
    divElement.classList.add('incoming');
  }

  // Agregar el mensaje al DIV
  divElement.innerHTML = `
    <small>${name}</small>
    <p>${message}</p>
  `;

  // Agregar el DIV al chat
  chatElement.appendChild(divElement);

  chatElement.scrollTop = chatElement.scrollHeight;
};

socket.on('connect', () => {
  lblStatusOffline.classList.add('hidden');
  lblStatusOnline.classList.remove('hidden');
});

socket.on('disconnect', () => {
  lblStatusOffline.classList.remove('hidden');
  lblStatusOnline.classList.add('hidden');
});

socket.on('on-message', renderMessage);

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const message = input.value;
  input.value = '';

  socket.emit('send-message', message);
});

socket.on('on-clients-changed', renderUsers);
