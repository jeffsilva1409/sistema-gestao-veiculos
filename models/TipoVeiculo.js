const Sequelize = require('sequelize');
const db = require('../config/database');

const TipoVeiculo = db.define('tipo_veiculo', {
    id_tipo: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    tipo: {
        type: Sequelize.STRING(50)
    }
}, { timestamps: false, tableName: 'tipo_veiculo' });

module.exports = TipoVeiculo;