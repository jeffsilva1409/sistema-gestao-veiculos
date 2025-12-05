const Sequelize = require('sequelize');
const db = require('../config/database');

const Proprietario = db.define('proprietario', {
    cpf: {
        type: Sequelize.STRING(14),
        primaryKey: true,
        allowNull: false
    },
    nome: {
        type: Sequelize.STRING(100),
        allowNull: false
    },
    fone: {
        type: Sequelize.STRING(20)
    },
    total_veiculos: {
        type: Sequelize.INTEGER,
        defaultValue: 0
    }
}, { timestamps: false, tableName: 'proprietario' });

module.exports = Proprietario;