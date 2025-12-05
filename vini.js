document.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // -------- VERIFICAÇÃO: FORMULÁRIO TODO EM BRANCO --------
    if (nome === "" && email === "" && mensagem === "") {
        alert("O formulário está vazio! Preencha antes de enviar.");
        return;
    }

    // -------- VERIFICAÇÃO: EMAIL VAZIO --------
    if (email === "") {
        alert("Por favor, insira um e-mail.");
        return;
    }

    // -------- VERIFICAÇÃO: EMAIL INVÁLIDO --------
    if (!email.includes("@") || !email.includes(".") || email.length < 5) {
        alert("E-mail inválido! Coloque um e-mail válido.");
        return;
    }

    // -------- SE TUDO ESTIVER OK --------
    alert("Formulário enviado com sucesso!");
    window.location.href = "inicio.html";  // Redireciona para página inicial
});
