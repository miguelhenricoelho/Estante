const express = require('express');
const router = express.Router();

const livroController = require('../controllers/livroController');

// GET - Listar todos
router.get('/', livroController.listar);

// POST - Cadastrar
router.post('/', livroController.cadastrar);

// DELETE - Remover pelo id
router.delete('/:id', livroController.remover);


module.exports = router;