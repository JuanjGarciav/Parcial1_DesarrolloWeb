'use strict';

let express    = require('express');
let bodyParser = require('body-parser');

let app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

let userRoutes     = require('./routes/users');
let articuloRoutes = require('./routes/articulos');

app.use('/', userRoutes);
app.use('/', articuloRoutes);

module.exports = app;