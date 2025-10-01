// let usuario = prompt("Digite o usuario")
// let senha = prompt("Digite o senha")


function login(){

    let usuario = document.getElementById('usuario').value
    let senha = document.getElementById('senha').value

    if (usuario== "admin" && senha == "1234"){
        window.location.href = "bemvindo.html"
    } else{
        alert("Você é quase gay")
    } 
}