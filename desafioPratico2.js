function verificar() {
    let nome = document.getElementById ("nome").value;
    let nota = document.getElementById ("nota").value;

    if (nome == ""){
        let p = document.getElementById("test.nome");
        p.innerHTML = "O campo não pode ser vazio.";
        p.style.color = "red";
    }   
        
    if (nota > 10 || nota < 0){
        let p = document.getElementById("test.nota");
        p.innerHTML = "nota inválidade";
        p.style.color = "red";

    }else if(nota >= 7){
        let p = document.getElementById("test.nota");
        p.innerHTML = "Aluno aprovado";
        p.style.color = "green"; 
    }else if(nota >= 5 && nota < 7){
        let p = document.getElementById("test.nota");
        p.innerHTML = "Aluno em recuperação";
        p.style.color = "yellow";
    }else if(nota < 5 ){
        let p = document.getElementById("test.nota");
        p.innerHTML = "Aluno reprovado";
        p.style.color = "red";
    }
}