// //declarando variavel
// var media = prompt("Digite a nota")

function calculo(){

    let media = document.getElementById("notaAluno").value  

    document.getElementById("resultado").innerHTML = media

    if (media >= 7){
        console.log("Aprovado")
    } else {
        console.log("Reprovado")
    }

}

function calculo2(){

    var nota1 = parseInt(document.getElementById("nota1").value);
    var nota2 = parseInt(document.getElementById("nota2").value);
    let media = (nota1 + nota2)/2


    if (media >= 7){
        document.getElementById("resultado").innerHTML = "Aprovado, média final " + media
    } else {
        document.getElementById("resultado").innerHTML = "Reprovado, média final " + media
    }

}

function calculo3(){

    var nota1 = parseInt(document.getElementById("nota1").value);
    var nota2 = parseInt(document.getElementById("nota2").value);
    let media = (nota1 + nota2)/2


    // Condições
    if (media >= 7) {
        document.getElementById("resultado").innerHTML = "Aprovado " + media;
    } else if (media >= 5) {
        document.getElementById("resultado").innerHTML = "Recuperação "+ media;
    } else {
        document.getElementById("resultado").innerHTML =  "Reprovado "+ media;
    }
}
