const jwt = require('jsonwebtoken');
const SECRET = 'minha_chave_secreta_academica';

module.exports = {
    login: (req, res) => {
        const { usuario, senha } = req.body;
        
        // Simulação de login de sistema (Admin)
        if (usuario === 'admin' && senha === '123456') {
            const token = jwt.sign({ id: 1, role: 'admin' }, SECRET, { expiresIn: '1h' });
            return res.json({ auth: true, token });
        }
        res.status(401).json({ auth: false, message: 'Credenciais inválidas' });
    }
};