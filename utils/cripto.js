const crypto = require("crypto");

const gerarHash = (senha) => {
    const salt = crypto.randomBytes(16).toString("hex");

    const hash = crypto.scryptSync(senha, salt, 64).toString("hex");

    return `${salt}:${hash}`;
};

const verificarSenha = (senha, senhaSalva) => {
    if (!senha || !senhaSalva || typeof senhaSalva !== "string") {
        return false;
    }

    const partes = senhaSalva.split(":");

    if (partes.length !== 2) {
        return false;
    }

    const [salt, hash] = partes;

    if (!/^[a-f0-9]{32}$/i.test(salt) ||
        !/^[a-f0-9]{128}$/i.test(hash)) {
        return false;
    }

    const hashSalvo = Buffer.from(hash, "hex");
    const novaHash = crypto.scryptSync(senha, salt, 64);

    return crypto.timingSafeEqual(novaHash, hashSalvo);
};

module.exports = {
    gerarHash,
    verificarSenha
};