/* // exibir um alert se o campo não for respondido
function validar() {
    let nome = document.getElementById("nome").value;
    let idade =document.getElementById("idade").value;
    let email =document.getElementById("email").value;

    if (nome == ""){
        alert("Digite seu nome!");
    }else if (idade == ""){
        alert("Digite sua idade!");
    }else if (email == ""){
        alert("Digite seu email!");
    }else{
        alert("Cadastro realizado com sucesso!")
    }
} */

function verificar() {
    let nome = document.getElementById("nome").value;
    
    if (nome == ""){
        let p = document.getElementById("teste");
        p.innerHTML = "O campo não pode ser vazio.";
        p.style.color = "red";
    } else{
        let p = document.getElementById("teste");''
        p.innerHTML = "Parabéns tudo certinho!";
        p.style.color = "green";
    }
}