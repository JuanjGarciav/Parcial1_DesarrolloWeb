'use strict';

let Articulo = require('../models/articulos');

function crearArticulo(req, resp){
    let requestBody = req.body;

    if(!requestBody){
        resp.status(400).send({ message: 'no body was sent' });
    }
    else if(!requestBody.titulo || !requestBody.precio){
        resp.status(400).send({ message: 'missing mandatory fields' });
    }
    else if(requestBody.titulo.trim() === '' || requestBody.precio <= 0){
        resp.status(400).send({ message: 'invalid values in mandatory fields' });
    }
    else{
        let nuevoArticulo = new Articulo();
        nuevoArticulo.titulo      = requestBody.titulo;
        nuevoArticulo.descripcion = requestBody.descripcion;
        nuevoArticulo.precio      = requestBody.precio;

        nuevoArticulo.save().then(
            (articuloCreado) => {
                resp.status(201).send({ message: 'article created', articulo: articuloCreado });
            },
            err => {
                resp.status(500).send({ message: 'internal error', error: err });
            }
        );
    }
}

function consultarTodos(req, resp){
    Articulo.find({ }).then(
        (articulos) => {
            resp.status(200).send(articulos);
        }
    ).catch(
        (err) => {
            resp.status(500).send({ message: 'Error al consultar artículos' });
        }
    );
}

function consultarPorId(req, resp){
    let articuloId = req.params.articuloId;
    Articulo.findById(articuloId).then(
        (articulo) => {
            resp.status(200).send(articulo);
        }
    ).catch(
        (err) => {
            resp.status(500).send({ message: 'Error al consultar artículo' });
        }
    );
}

module.exports = { crearArticulo, consultarTodos, consultarPorId };