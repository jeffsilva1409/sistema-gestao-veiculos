const Sequelize = require('sequelize');

const sequelize = new Sequelize('db_veiculos', 'root', 'root', {
    host: 'localhost',
    dialect: 'mysql',
    timezone: '-03:00'
});

module.exports = sequelize;