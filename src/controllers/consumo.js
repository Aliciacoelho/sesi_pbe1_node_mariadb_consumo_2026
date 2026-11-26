
const con = require("../db");

// Listar todos os consumos
const listar = (req, res) => {
    con.query("SELECT * FROM consumo", (erro, resultado) => {
        if (erro) return res.status(500).json(erro);
        res.json(resultado);
    });
};

// Buscar consumo por ID
const buscar = (req, res) => {
    const { id } = req.params;

    con.query("SELECT * FROM consumo WHERE id = ?", [id], (erro, resultado) => {
        if (erro) return res.status(500).json(erro);
        res.json(resultado);
    });
};

// Cadastrar consumo
const cadastrar = (req, res) => {
    const { usuarioId, local, equipamento, consumoKwh, mesReferencia, status } = req.body;

    con.query(
        `INSERT INTO consumo
        (usuarioId, local, equipamento, consumoKwh, mesReferencia, status)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [usuarioId, local, equipamento, consumoKwh, mesReferencia, status],
        (erro, resultado) => {
            if (erro) return res.status(500).json(erro);

            res.status(201).json({
                mensagem: "Consumo cadastrado com sucesso!",
                id: resultado.insertId
            });
        }
    );
};

// Editar consumo
const editar = (req, res) => {
    const { id } = req.params;
    const { usuarioId, local, equipamento, consumoKwh, mesReferencia, status } = req.body;

    con.query(
        `UPDATE consumo SET
        usuarioId = ?,
        local = ?,
        equipamento = ?,
        consumoKwh = ?,
        mesReferencia = ?,
        status = ?
        WHERE id = ?`,
        [usuarioId, local, equipamento, consumoKwh, mesReferencia, status, id],
        (erro, resultado) => {
            if (erro) return res.status(500).json(erro);

            res.json({ mensagem: "Consumo atualizado com sucesso!" });
        }
    );
};

// Excluir consumo
const excluir = (req, res) => {
    const { id } = req.params;

    con.query("DELETE FROM consumo WHERE id = ?", [id], (erro, resultado) => {
        if (erro) return res.status(500).json(erro);

        res.json({ mensagem: "Consumo excluído com sucesso!" });
    });
};

// Resumo do consumo médio
const resumo = (req, res) => {
    con.query(
        "SELECT AVG(consumoKwh) AS mediaConsumo FROM consumo",
        (erro, resultado) => {
            if (erro) return res.status(500).json(erro);

            res.json({
                mensagem: "Resumo do consumo energético",
                mediaConsumoKwh: Number(resultado[0].mediaConsumo)
            });
        }
    );
};

// Exportar funções
module.exports = {
    listar,
    buscar,
    cadastrar,
    editar,
    excluir,
    resumo
};
