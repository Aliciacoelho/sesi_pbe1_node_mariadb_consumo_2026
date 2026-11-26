
const mysql = require("mysql2");

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "gestao_consumo"
});

con.connect((erro) => {
    if (erro) {
        console.log("Erro ao conectar ao banco:", erro);
        return;
    }

    console.log("Conectado ao banco gestao_consumo!");
});

module.exports = con;
