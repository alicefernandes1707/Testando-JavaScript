function verificar() {
    let nome = document.getElementById ("nome").value;
    let idade = document.getElementById ("idade").value;

    if (nome == ""){
        let p = document.getElementById("teste");
        p.innerHTML = "O campo não pode ser vazio.";
        p.style.color = "red";
    }   
        
    if (idade < 18 && idade > 0){
        let p = document.getElementById("teste2");
        p.innerHTML = "Menor de idade";
        p.style.color = "red";

    }else if(idade >= 18){
        let p = document.getElementById("teste2");
        p.innerHTML = "Maior de idade";
        p.style.color = "green"; 
    }else if(idade <= 0){
        let p = document.getElementById("teste2");
        p.innerHTML = "Idade inválida";
        p.style.color = "red";
    }
}
