require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const db = require("./config/database.js");

const produtoRoutes = require("./routes/produtoRoutes.js");
const usuarioRoutes = require("./routes/usuarioRoutes.js");

const app = express();

app.use(cors());
app.use(express.json());

// Página inicial: login
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});

// Arquivos do frontend
app.use(express.static(path.join(__dirname, "public")));

// Rotas da API
app.use("/api/produtos", produtoRoutes);
app.use("/api/usuarios", usuarioRoutes);

// Verifica se a API está funcionando
app.get("/api", (req, res) => {
    res.json({
        mensagem: "API funcionando!"
    });
});

// Porta do servidor
const PORT = process.env.PORT || 3000;

// Testa o MySQL antes de iniciar o servidor
const iniciarServidor = async () => {
    try {
        const conexao = await db.getConnection();

        console.log("MySQL conectado com sucesso!");

        conexao.release();

        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });

    } catch (erro) {
        console.error("Erro ao conectar ao MySQL:", erro.message);
        process.exit(1);
    }
};

iniciarServidor();