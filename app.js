const express = require('express');
const cors = require('cors');
const db = require('./config/database');

// 1. Criar a aplicação Express define o app
const app = express(); 

// 2. Configurações básicas
app.use(cors());
app.use(express.json());

// 3. Importar Controllers
const DatabaseController = require('./controllers/DatabaseController');
const AuthController = require('./controllers/AuthController');
const VeiculoController = require('./controllers/VeiculoController');
const ProprietarioController = require('./controllers/ProprietarioController'); 

// 4. Importar Middleware
const authMiddleware = require('./middleware/auth');

// --- DEFINIÇÃO DAS ROTAS ---

// Rota Pública (Login)
app.post('/login', AuthController.login);

// Middleware de segurança (Tudo abaixo daqui exige Token)
app.use(authMiddleware);

//CRUD BANCO DE DADOS TRIGGER E PROCEDULE 
app.get('/relatorios/geral', DatabaseController.relatorioGeral);
app.get('/relatorios/resumo-tipos', DatabaseController.viewResumoTipos);
app.post('/admin/reajuste', DatabaseController.executarReajuste);

// --- CRUD PROPRIETÁRIOS ---
app.post('/proprietarios', ProprietarioController.create);
app.get('/proprietarios', ProprietarioController.findAll);
app.get('/proprietarios/:cpf', ProprietarioController.findOne);
app.put('/proprietarios/:cpf', ProprietarioController.update);
app.delete('/proprietarios/:cpf', ProprietarioController.delete);

// --- CRUD VEÍCULOS ---
app.post('/veiculos', VeiculoController.create);
app.get('/veiculos', VeiculoController.findAll);
app.get('/veiculos/:placa', VeiculoController.findOne);
app.put('/veiculos/:placa', VeiculoController.update);
app.delete('/veiculos/:placa', VeiculoController.delete);

// --- CONSULTAS ESPECÍFICAS ---
app.get('/veiculos/proprietario/:cpf', VeiculoController.findByProprietario);
app.get('/veiculos/tipo/:id_tipo', VeiculoController.findByTipo);

// 5. Iniciar Servidor (Só inicia se conectar no banco)
db.sync().then(() => {
    app.listen(3000, () => {
        console.log('Servidor rodando na porta 3000');
        console.log('Conexão com o banco estabelecida com sucesso.');
    });
}).catch(err => {
    console.error('Erro ao conectar no banco de dados:', err);
});