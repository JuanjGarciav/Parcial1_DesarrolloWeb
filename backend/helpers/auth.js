'use strict';

let jwt    = require('jwt-simple');
let moment = require('moment');

let secret = 'asdayiuttyi34578.,,qw';

function createToken(usuario){
    let payload = {
        sub      : usuario._id,
        username : usuario.username,
        rol      : usuario.rol,
        iat      : moment().unix(),
        exp      : moment().add(5, 'minutes').unix()
    };
    return jwt.encode(payload, secret);
}

function validateToken(req, res, next){
    try{
        let token   = req.headers.authorization.replace('Bearer ', '');
        let payload = jwt.decode(token, secret);
        req.header.userId   = payload.sub;
        req.header.userRol  = payload.rol;
        next();
    }
    catch(ex){
        res.status(401).send({ message: 'Token inválido' });
    }
}


function validateAdmin(req, res, next){
    try{
        let token   = req.headers.authorization.replace('Bearer ', '');
        let payload = jwt.decode(token, secret);
        if(payload.rol !== 'admin'){
            return res.status(403).send({ message: 'No autorizado. Se requiere rol de administrador' });
        }
        req.header.userId  = payload.sub;
        req.header.userRol = payload.rol;
        next();
    }
    catch(ex){
        res.status(401).send({ message: 'Token inválido' });
    }
}

module.exports = { createToken, validateToken, validateAdmin };