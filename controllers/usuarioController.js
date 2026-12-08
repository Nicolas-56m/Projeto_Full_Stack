const usuarioModel = require("../models/usuarioModel");

const cadastrar = async (req, res) => {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                erro: "Preencha todos os campos."
            });
        }

        if (nome.trim().length > 150) {
            return res.status(400).json({
                erro: "O nome deve ter no máximo 150 caracteres."
            });
        }

        if (email.trim().length > 100) {
            return res.status(400).json({
                erro: "O e-mail deve ter no máximo 100 caracteres."
            });
        }

        if (senha.length < 8) {
            return res.status(400).json({
                erro: "A senha precisa ter pelo menos 8 caracteres."
            });
        }

        const usuario = await usuarioModel.cadastrar({
            nome: nome.trim(),
            email: email.trim(),
            senha
        });

        return res.status(201).json(usuario);

    } catch (erro) {
        if (erro.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                erro: "Este e-mail já está cadastrado."
            });
        }

        console.error(erro);

        return res.status(500).json({
            erro: "Erro interno ao cadastrar usuário."
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                erro: "Informe o e-mail e a senha."
            });
        }

        const usuario = await usuarioModel.login({
            email: email.trim(),
            senha
        });

        if (!usuario) {
            return res.status(401).json({
                erro: "E-mail ou senha incorretos."
            });
        }

        return res.status(200).json(usuario);

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            erro: "Erro interno ao realizar login."
        });
    }
};

module.exports = {
    cadastrar,
    login
};