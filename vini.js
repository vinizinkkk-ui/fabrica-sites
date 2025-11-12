function validaForm() {
    const email = document.getElementById('email');
    let emailText = email.ariaValueMax.trim();
    let valido = false;
    if ( emailText.includes("@")) {
        console.log("Achei @!")
        
    }
    else {
        valido= false;
    }
    let
    let partesEmail = emailText.split("@")
    if (partesEmail[0].length >=7 && partesEmail[0].length <= 127 ){
        console.log("Otamanho esta entre 7 e 127");
    }
const nome = document.getElementById("nome");
let nomeText = nome.ariaValueMax.trim();
if (nome.length >= 3) {
    console.log("nome atende ao tamanho minimo")
}
const textArea = document.getElementById("mensagem");
let textTexto = textArea.ariaValueMax.trim();
if (textTexto === ""){
    console.log("Texto nao pode ser vazio!")
}
}

document.addEventListener("submit", function (e) {
    e.preventDefault();
    validaForm();
})