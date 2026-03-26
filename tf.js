//uso básico de função: 
  function basica(){
    console.log("Olá, mundo!");
  }
    basica();


//função como valor em constante:
  console.log("2 - Função em constante:")

    const soma = function(a, b) {
    return a + b
}

console.log("Soma:", soma(5, 3))
console.log("\n")


//função como método de objeto:
console.log("3 - Função dentro de objeto:")

const pessoa = {
    nome: "Carol",
    falar: function() {
        return "Meu nome é " + this.nome
    }
}

console.log(pessoa.falar())
console.log("\n")


//exemplo de callback:
console.log("4 - Callback:")

function executarOperacao(a, b, operacao) {
    return operacao(a, b)
}

function multiplicar(x, y) {
    return x * y
}

console.log("Resultado:", executarOperacao(4, 5, multiplicar))