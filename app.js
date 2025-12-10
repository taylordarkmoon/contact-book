const express = require('express');
const path = require('path');
const contactsRouter = require('./routes/contacts');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/contacts', contactsRouter);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log('Сервер запущен на http://localhost:' + PORT);
});