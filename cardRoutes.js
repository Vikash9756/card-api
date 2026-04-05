const express = require('express');
const router = express.Router();

const cardController = require('../controllers/cardController');
console.log("Controller:", cardController); 

// ✅ USE OBJECT (important)
router.get('/', cardController.getAllCards);
router.get('/:id', cardController.getCardById);
router.post('/', cardController.addCard);
router.put('/:id', cardController.updateCard);
router.delete('/:id', cardController.deleteCard);

module.exports = router;