
const express = require("express");
const cors = require("cors");
const con = require("./src/db");
const routes = require("./src/routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(routes);

app.get("/", (req, res) => {
    res.send("Back-end Energia respondendo!");
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
