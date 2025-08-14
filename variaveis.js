// 1. Declarando algumas variáveis para testes

let a = 10 // variável a, com valor 10 (let significa que nao muda o valor)
let b = 20 // variável b, com valor 20
let c = 30 // variável c, com valor 30

// 2. Testando operadores de compração

console.log("Operadores de comparação:")
console.log("a é igual a b? " + (a == b)) // Concataneção com comparação
console.log("a é diferente de b? " + (a != b)) //  Operador para testar diferença (!=)
console.log("a é maior que b? " + (a > b)) // Operador para testar se é maior (>)
console.log("a é menor que b? " + (a < b)) // Operador para testar se é menor (<)
console.log("a é maior ou igual a b? " + (a >= b)) // Operador de maior ou igual (>=)
console.log("a é menor ou igual a b? " + (a <= b)) // Operador de menor ou igual (<=)

// 3. Testando operadores lógicos

console.log("\n Operadores Lógicos: ") // \n é para quebra de linha

console.log("a é maior que 5 E b é menor que 30? " + (a > 5 && b < 30)) // Operador lógico "E" ou "AND" (&&)
console.log("a é menor que 20 E b é maior que 10? " + (a < 20 && b > 10))
console.log("a é igual a 10  E c é maior que 20? " + (a = 10 && c > 20))
console.log("a é menor que 15 E c é igual ou menor que 30? " + (a = 15 && c <= 30))

// OR

console.log("a é igual a 10 OU b é maior que 25? " + (a == 10 || b > 25)) // Operador lógico "OU" ou "OR" (||)

// NOT

console.log("a não é maior 5? " +  !(a > 5)) // Operador lógico "NÃO" ou "NOT" (!)



