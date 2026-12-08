const db = require("../config/database.js");
const cripto = require("../utils/cripto.js");

const cadastrar = async ({ nome, email, senha }) => {
    const senhaHash = cripto.gerarHash(senha);

    const [resultado] = await db.query(
        `INSERT INTO usuarios (nome, email, senha, isadmin)
         VALUES (?, ?, ?, FALSE)`,
        [nome, email, senhaHash]
    );

    return {
        id: resultado.insertId,
        nome,
        email,
        isadmin: false
    };
};

const login = async ({ email, senha }) => {
    const [linhas] = await db.query(
        `SELECT id, nome, email, senha, isadmin
         FROM usuarios
         WHERE email = ?`,
        [email]
    );

    if (linhas.length === 0) {
        return null;
    }

    const usuario = linhas[0];

    const senhaValida = cripto.verificarSenha(
        senha,
        usuario.senha
    );

    if (!senhaValida) {
        return null;
    }

    delete usuario.senha;

    return usuario;
};

module.exports = {
    cadastrar,
    login
};