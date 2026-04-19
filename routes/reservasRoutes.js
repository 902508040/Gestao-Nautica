const express = require('express');
const router = express.Router();

const reservasController = require('../controllers/reservasController');

//US009
router.get('/disponiveis', reservasController.barcosDisponiveis);

//US010
router.post('/', reservasController.criarReserva);

//US011
router.get('/:id', reservasController.listarPorMarinheiro);

//US012
router.delete('/:id', reservasController.cancelarReserva);

module.exports = router;