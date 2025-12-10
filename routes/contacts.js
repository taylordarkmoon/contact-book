const express = require('express');
const router = express.Router();
const contactsController = require('../controllers/contactsController');

// Получить все
router.get('/', contactsController.getAll);

// Получить один
router.get('/:id', contactsController.getOne);

// Добавить
router.post('/', contactsController.create);

// Изменить
router.put('/:id', contactsController.update);

// Удалить
router.delete('/:id', contactsController.delete);

module.exports = router;