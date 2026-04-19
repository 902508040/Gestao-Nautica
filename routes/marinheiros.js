const express = require('express');
const router = express.Router();
const controller = require('../controllers/marinheiroController');

router.post('/', controller.criarMarinheiro);

router.get('/', controller.listarMarinheiros);

router.get('/classificacao/:classificacao', controller.filtrarPorClassificacao);

router.get('/:id', controller.obterPorId);

router.put('/:id', controller.atualizarClassificacao);

router.delete('/:id', controller.apagarMarinheiro);

module.exports = router;