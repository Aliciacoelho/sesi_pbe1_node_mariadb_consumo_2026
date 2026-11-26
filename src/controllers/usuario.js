
const con = require("../db");

// Listar todos os usuários
const listar = (req, res) => {
    con.query("SELECT id, nome, email FROM usuario", (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultado);
    });
};

// Buscar usuário por ID
const buscar = (req, res) => {
    const { id } = req.params;

    con.query(
        "SELECT id, nome, email FROM usuario WHERE id = ?",
        [id],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultado);
        }
    );
};

// Cadastrar usuário
const cadastrar = (req, res) => {
    const { nome, email, senha } = req.body;

    con.query(
        "INSERT INTO usuario (nome, email, senha) VALUES (?, ?, PASSWORD(?))",
        [nome, email, senha],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.status(201).json({
                mensagem: "Usuário cadastrado com sucesso!",
                id: resultado.insertId
            });
        }
    );
};

// Editar usuário
const editar = (req, res) => {
    const { id } = req.params;
    const { nome, email, senha } = req.body;

    con.query(
        "UPDATE usuario SET nome = ?, email = ?, senha = PASSWORD(?) WHERE id = ?",
        [nome, email, senha, id],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({ mensagem: "Usuário atualizado com sucesso!" });
        }
    );
};

// Excluir usuário
const excluir = (req, res) => {
    const { id } = req.params;

    con.query(
        "DELETE FROM usuario WHERE id = ?",
        [id],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({ mensagem: "Usuário excluído com sucesso!" });
        }
    );
};


// Login
const login = (req, res) => {
    const { email, senha } = req.body;

    con.query(
        "SELECT id, nome, email FROM usuario WHERE email = ? AND senha = PASSWORD(?)",
        [email, senha],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            if (resultado.length === 0) {
                return res.status(401).json({
                    mensagem: "E-mail ou senha incorretos!"
                });
            }

            res.json({
                mensagem: "Login realizado com sucesso!",
                usuario: resultado[0]
            });
        }
    );
};

module.exports = {
    listar,
    buscar,
    cadastrar,
    editar,
    excluir,
    login
};
