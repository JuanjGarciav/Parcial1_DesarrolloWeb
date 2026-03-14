'use strict';

let express            = require('express');
let router             = express.Router();
let articuloController = require('../controllers/articulos');
let auth               = require('../helpers/auth');

// Solo los usuarios administradores pueden crear artículos
router.post('/api/articulo',             auth.validateAdmin, articuloController.crearArticulo);

// Cualquier usuario autenticado puede consultar
router.get('/api/articulos',             auth.validateToken, articuloController.consultarTodos);
router.get('/api/articulo/:articuloId',  auth.validateToken, articuloController.consultarPorId);

module.exports = router;