const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/contacts.json');

function readData() {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeData(contacts) {
  fs.writeFileSync(filePath, JSON.stringify(contacts, null, 2));
}

// Контроллеры
const contactsController = {
  // Получить все
  getAll: (req, res) => {
    const contacts = readData();
    res.json(contacts);
  },

  // Получить один
  getOne: (req, res) => {
    const contacts = readData();
    const id = parseInt(req.params.id);
    const contact = contacts.find(c => c.id === id);
    
    if (contact) {
      res.json(contact);
    } else {
      res.status(404).json({ error: 'Контакт не найден' });
    }
  },

  // Создать
  create: (req, res) => {
    const contacts = readData();
    const newContact = req.body;
    
    // Находим максимальный ID и увеличиваем на 1
    const maxId = contacts.length > 0 
      ? Math.max(...contacts.map(c => c.id)) 
      : 0;
    newContact.id = maxId + 1;
    
    contacts.push(newContact);
    writeData(contacts);
    
    res.status(201).json(newContact);
  },

  // Обновить
  update: (req, res) => {
    const contacts = readData();
    const id = parseInt(req.params.id);
    const newData = req.body;
    
    // Находим индекс
    const index = contacts.findIndex(c => c.id === id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Контакт не найден' });
    }
    
    // Обновляем
    contacts[index] = { ...contacts[index], ...newData };
    writeData(contacts);
    
    res.json(contacts[index]);
  },

  // Удалить 
  delete: (req, res) => {
    const contacts = readData();
    const id = parseInt(req.params.id);
    
    const newContacts = contacts.filter(c => c.id !== id);
    
    if (contacts.length === newContacts.length) {
      return res.status(404).json({ error: 'Контакт не найден' });
    }
    
    writeData(newContacts);
    res.json({ message: 'Контакт удален' });
  }
};

module.exports = contactsController;