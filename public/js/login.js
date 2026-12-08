const formLogin = document.getElementById("formLogin");
const mensagem = document.getElementById("mensagem");

formLogin.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    mensagem.textContent = "Verificando dados...";

    try {
        const resposta = await fetch("/api/usuarios/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, senha })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent = dados.erro || "E-mail ou senha incorretos.";
            return;
        }

        // Guarda somente os dados públicos retornados pelo backend.
        sessionStorage.setItem("usuario", JSON.stringify(dados));

        mensagem.textContent = "Login realizado com sucesso!";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);

    } catch (erro) {
        console.error(erro);
        mensagem.textContent = "Não foi possível conectar ao servidor.";
    }
});