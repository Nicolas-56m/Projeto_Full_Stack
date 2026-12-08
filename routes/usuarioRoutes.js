const express = require("express");
const router = express.Router();

const usuarioController = require("../controllers/usuarioController.js");

//Associa cada metodo HTTP a sua funcao no controller
//GET, GET, POST,PUT,DELETE
router.get('/', usuarioController.listar);
router.get('/:id', usuarioController.buscarPorId);
router.post('/', usuarioControllerController.criar);
router.put('/:id', usuarioControllerController.atualizar);
router.delete('/:id', usuarioController.excluir);

module.exports = router;