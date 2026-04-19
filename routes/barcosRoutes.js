const express = require('express');
const router = express.Router();
const controller = require('../controllers/barcoController');

router.get('/', (req, res) => {
  console.log('GET /barcos chamado');
  controller.listarBarcos(req, res);
});

router.post('/', controller.criarBarco);

router.delete('/:id', controller.apagarBarco);

module.exports = router;