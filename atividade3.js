// Função de exibir mensagem
function exibirMensagem() {
    alert("Conheça nossos serviços!");
}

// Função de duplo clique
function duploClique() {
    alert("Nosso serviços.");
}

// Função  destacar ao passar o mouse
function destacar() {
    document.getElementById("suporte")
    .style.backgroundColor ="red";
}
function resturar() {
    document.getElementById("suporte")
    .style.backgroundColor="#373c46";
}

//Formulario do nome(onfocus)
 function nome() {
    document.getElementById("nome").innerHTML =
   "Digite seu nome completo.";
}

//Forumalario e-mail(onchage)
function email() {
    let email = document.getElementById("email").value;
    document.getElementById("resultadoEmail").innerHTML =
    "E-mail registrado: " + email;
}
// Evento de janelas(onload)
    function boasVindas() {
    alert("Seja bem-vindo à Minha Página Interativa!");
}

// Evento de janelas(onresize)
    function redimensionar() {
    document.getElementById("janela").innerHTML =
    "Você alterou o tamanho da janela do navegador!";
}