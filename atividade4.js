function cadastrar(){
    let nome = document.getElementById ("nome").value;
    let idade  = document.getElementById ("idade").value;
    let email = document.getElementById ("email").value;
    let telefone = document.getElementById ("telefone").value;
    let curso = document.getElementById ("curso").value;
    let data = document.getElementById ("data").value;
    let turno = document.getElementById ("turno").value;
    let p = document.getElementById("test.cadastro");
if (nome == ""){
        p.innerHTML = "Insira o seu nome.";
        p.style.color = "red";
}
else if (idade == "" || idade <1){
        p.innerHTML = "Inválido, insira a sua idade.";
        p.style.color = "red";
}
else if (email == ""){
        p.innerHTML = "Insira o seu e-mail.";
        p.style.color = "red";
} 
else if (telefone == ""){
        p.innerHTML = "Insira seu número de telefone.";
        p.style.color = "red";
}
else if (curso == ""){
        p.innerHTML = "Escolha um curso.";
        p.style.color = "red";
} 
else if (data == ""){
        p.innerHTML = "Insira data de nascimento";
        p.style.color = "red";
}
else if (turno == ""){
        p.innerHTML = "Escolha turno";
        p.style.color = "red";
}
else{
    let i;

    if (idade >= 1 && idade <=11){
        i="Você é criança";
    }else if (idade >= 12 && idade <=17){
        i="Você é adolescente";
    }else if (idade>=18 && idade <=59){
        i="Você é adulto";
    }else{
        i="Você é idoso";
    }
    p.innerHTML = "Cadastro realizado com sucesso! " + i;
    p.style.color = "green";
}
}
function limpar(){
    let nome = (document.getElementById ("nome").value="");
    let idade  = (document.getElementById ("idade").value="");
    let email = (document.getElementById ("email").value="");
    let telefone = (document.getElementById ("telefone").value="");
    let curso = (document.getElementById ("curso").value="");
    let data = (document.getElementById ("data").value="");
    let turno = (document.getElementById ("turno").value="");
    let p = (document.getElementById("test.cadastro").value="");
}