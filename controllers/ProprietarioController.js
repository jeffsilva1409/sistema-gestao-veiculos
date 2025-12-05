const Proprietario = require('../models/Proprietario');
const Veiculo = require('../models/Veiculo'); // Opcional: caso queira trazer os veículos junto

module.exports = {
    // 1. Criar novo proprietário
    async create(req, res) {
        try {
            const { cpf, nome, fone } = req.body;
            
            // Verifica se já existe
            const existe = await Proprietario.findByPk(cpf);
            if(existe) {
                return res.status(400).json({ error: 'Proprietário já cadastrado com este CPF.' });
            }

            const novoProprietario = await Proprietario.create({ cpf, nome, fone });
            return res.status(201).json(novoProprietario);
        } catch (error) {
            return res.status(400).json({ error: 'Erro ao criar proprietário: ' + error.message });
        }
    },

    // 2. Listar todos
    async findAll(req, res) {
        try {
            const proprietarios = await Proprietario.findAll();
            return res.json(proprietarios);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    // 3. Buscar um único proprietário pelo CPF
    async findOne(req, res) {
        try {
            const { cpf } = req.params;
            const proprietario = await Proprietario.findByPk(cpf);

            if (!proprietario) {
                return res.status(404).json({ error: 'Proprietário não encontrado.' });
            }

            return res.json(proprietario);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    // 4. Atualizar dados
    async update(req, res) {
        try {
            const { cpf } = req.params;
            const { nome, fone } = req.body;

            const proprietario = await Proprietario.findByPk(cpf);
            if (!proprietario) {
                return res.status(404).json({ error: 'Proprietário não encontrado.' });
            }

            await proprietario.update({ nome, fone });
            return res.json(proprietario);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    // 5. Deletar proprietário
    async delete(req, res) {
        try {
            const { cpf } = req.params;
            
            const proprietario = await Proprietario.findByPk(cpf);
            if (!proprietario) {
                return res.status(404).json({ error: 'Proprietário não encontrado.' });
            }

            await proprietario.destroy();
            return res.status(204).send(); // 204 = No Content (Sucesso sem corpo de resposta)
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }
};