const Veiculo = require('../models/Veiculo');
const Proprietario = require('../models/Proprietario');
const TipoVeiculo = require('../models/TipoVeiculo');

module.exports = {
    // 1. Criar Veículo
    async create(req, res) {
        try {
            const { placa_veiculo, modelo_veiculo, preco_veiculo, cpf_proprietario } = req.body;
            
            // Regra de Negócio Automática
            let id_tipo = 1; 
            if (preco_veiculo >= 45000 && preco_veiculo < 90000) {
                id_tipo = 2;
            } else if (preco_veiculo >= 90000) {
                id_tipo = 3;
            }

            const novoVeiculo = await Veiculo.create({
                placa_veiculo,
                modelo_veiculo,
                preco_veiculo,
                cpf_proprietario,
                id_tipo
            });
            return res.status(201).json(novoVeiculo);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    },

    // BUSCAR VEÍCULO ESPECÍFICO (Pela Placa)
    async findOne(req, res) {
        try {
            const { placa } = req.params;
            
            // Busca o veículo e traz os dados do Dono e do Tipo junto
            const veiculo = await Veiculo.findByPk(placa, {
                include: [Proprietario, TipoVeiculo]
            });

            if (!veiculo) {
                return res.status(404).json({ error: 'Veículo não encontrado' });
            }

            return res.json(veiculo);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    // 2. Listar Todos
    async findAll(req, res) {
        try {
            const veiculos = await Veiculo.findAll({ include: [Proprietario, TipoVeiculo] });
            return res.json(veiculos);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },

    // 3. ATUALIZAR 
    async update(req, res) {
        try {
            const { placa } = req.params;
            const { modelo_veiculo, preco_veiculo, cpf_proprietario } = req.body;

            const veiculo = await Veiculo.findByPk(placa);
            if (!veiculo) {
                return res.status(404).json({ error: 'Veículo não encontrado' });
            }

            // Recalcula o tipo se o preço mudar
            let id_tipo = veiculo.id_tipo;
            if (preco_veiculo) {
                if (preco_veiculo < 45000) id_tipo = 1;
                else if (preco_veiculo >= 45000 && preco_veiculo < 90000) id_tipo = 2;
                else if (preco_veiculo >= 90000) id_tipo = 3;
            }

            await veiculo.update({
                modelo_veiculo,
                preco_veiculo,
                cpf_proprietario,
                id_tipo
            });

            return res.json(veiculo);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    },

    // 4. Buscar por Proprietário
    async findByProprietario(req, res) {
        const { cpf } = req.params;
        const veiculos = await Veiculo.findAll({ where: { cpf_proprietario: cpf }, include: [TipoVeiculo] });
        return res.json(veiculos);
    },

    // 5. Buscar por Tipo
    async findByTipo(req, res) {
        const { id_tipo } = req.params;
        const veiculos = await Veiculo.findAll({ where: { id_tipo }, include: [Proprietario] });
        return res.json(veiculos);
    },
    
    // 6. Deletar
    async delete(req, res) {
        const { placa } = req.params;
        await Veiculo.destroy({ where: { placa_veiculo: placa } });
        return res.status(204).send();
    }
};