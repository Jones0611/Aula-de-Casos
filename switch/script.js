var escolha = parseInt(prompt(`Digite um numero de 1 a 4
    1 - São Paulo Campeão
    2- Corinthians Vice
    3 - Palmeiras sem mundial
    4 - Santos rebaixado`))
switch(escolha){
    case 1: 
        document.write("SPFC")
        break
    case 2: 
        document.write("SCCP")
        break
    case 3: 
        document.write("SEP")
        break
    case 4: 
        document.write("SFC")
        break
    default:
        document.write("Dados Invalidos")
}
