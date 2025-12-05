const db = require('../config/database'); // Sua conexão sequelize
const { QueryTypes } = require('sequelize');

module.exports = {
    // Rota para a Consulta Complexa A (Relatório Geral)
    async relatorioGeral(req, res) {
        try {
            const sql = `
                SELECT p.nome AS Proprietario, v.modelo_veiculo, v.preco_veiculo, t.tipo 
                FROM veiculo v
                INNER JOIN proprietario p ON v.cpf_proprietario = p.cpf
                INNER JOIN tipo_veiculo t ON v.id_tipo = t.id_tipo
                ORDER BY v.preco_veiculo DESC
            `;
            const resultados = await db.query(sql, { type: QueryTypes.SELECT });
            res.json(resultados);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Rota para usar a View de Resumo
    async viewResumoTipos(req, res) {
        try {
            // Chamando a View criada no banco
            const resultados = await db.query('SELECT * FROM vw_resumo_tipos', { type: QueryTypes.SELECT });
            res.json(resultados);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Rota para executar a Stored Procedure (Reajuste)
    async executarReajuste(req, res) {
        const { id_tipo, percentual } = req.body; // Ex: { "id_tipo": 1, "percentual": 10 }
        try {
            // Executando a Procedure
            await db.query(
                `CALL sp_reajustar_preco(:id_tipo, :percentual)`, 
                { 
                    replacements: { id_tipo, percentual }
                }
            );
            res.json({ message: "Reajuste aplicado com sucesso via Procedure!" });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};