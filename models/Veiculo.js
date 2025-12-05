const Sequelize = require('sequelize');
const db = require('../config/database');
const Proprietario = require('./Proprietario');
const TipoVeiculo = require('./TipoVeiculo');

const Veiculo = db.define('veiculo', {
    placa_veiculo: {
        type: Sequelize.STRING(10),
        primaryKey: true
    },
    modelo_veiculo: Sequelize.STRING(50),
    preco_veiculo: Sequelize.DECIMAL(10, 2),
    cpf_proprietario: Sequelize.STRING(14), // FK manual para referência
    id_tipo: Sequelize.INTEGER // FK manual para referência
}, { timestamps: false, tableName: 'veiculo' });

// Relacionamentos
Veiculo.belongsTo(Proprietario, { foreignKey: 'cpf_proprietario' });
Veiculo.belongsTo(TipoVeiculo, { foreignKey: 'id_tipo' });
Proprietario.hasMany(Veiculo, { foreignKey: 'cpf_proprietario' });

module.exports = Veiculo;