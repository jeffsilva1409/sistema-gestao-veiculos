const jwt = require('jsonwebtoken');
const SECRET = 'minha_chave_secreta_academica';

module.exports = (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(401).json({ error: 'Token não fornecido' });

    // Remove o 'Bearer ' se vier no header
    const tokenSemBearer = token.replace('Bearer ', '');

    jwt.verify(tokenSemBearer, SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ error: 'Token inválido' });
        req.userId = decoded.id;
        next();
    });
};