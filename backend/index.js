'use strict';

let mongoose    = require('mongoose');
let application = require('./application');

mongoose.connect('mongodb://localhost:27017/tiendaweb').then(
    () => {
        console.log('Conexion exitosa');
        application.listen(1703);
    },
    err => {
        console.error(err);
    }
);