const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');

const token = jwt.sign({ sub: 'usuario-prueba', rol: 'admin' }, JWT_SECRET, { expiresIn: '1h' });
console.log(token);
