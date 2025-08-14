// 1: Checando se pode acessar área restrita (>= 18 anos, assinatura)

// Declarando variáveis
let idd = 18 // A pessoa tem 18 anos
let temAssinatura = true // A pessoa tem uma assinatura (true)

// Verificando se a pessoa pode acessar a área
console.log("A pessoa pode acessar a área exclusiva? " + ( idd >= 18 && temAssinatura))

/*
A pessoa pode acessar a área exclusiva se for maior ou igual a 18 anos E se tiver uma assinatura paga.
O operador "&&" (AND) vai retornar true se as duas condições forem verdadeiras.
Passos:
1. Declarar as variáveis necessárias e atribuir os valores
2. Testar
*/

// 2: Comprar Bebida

//Variáveis
let idd2 = 21 // 18+ anos
let rg = true // Possue RG 

console.log("Pode comprar bebida alcoólica? " + ( idd2 >= 18 && rg))

// 3: Compra

let valor = 80 // Valor gasto na compra
let vip = true // Cliente Vip

console.log("Tem direito ao cupom de desconto? " + ( valor >= 100 || vip))

// 4: Vagas

let idoso = false
let pcd = true

console.log("Pode estacionar? " + (idoso || pcd))

// 5: Jogar

let videogame = false
let controle = false

console.log("Consegue jogar? " + (videogame || controle))

// 6: Login

let log = true
let adm = false

console.log("Pode acessar a área restrita? " + (log && adm))

// 7: Wifi

let senha = true
let alcance = false

console.log("Consegue ultilizar o wifi? " + (senha && alcance))

// 8: Empréstimo

let renda = 3200
let nome = false

console.log("Tem direito ao empréstimo?" + (renda >= 2000 && nome))

// 9: Desconto

let gasto = 280
let especial = false

console.log("Tem direito ao desconto? " + (gasto >= 150 || especial))

// 10: Evento
 
let idd3 = 20
let autorizaçao = true

console.log("Pode participar do evento? " + (idd3 >= 18 || autorizaçao))

// 11: Retirar o produto

let pago = true
let comprovante = true

console.log("Pode retirar o produto? " + (pago && comprovante))

// 12: Transporte

let dinheiro = 80
let cartao = false

console.log("Pode usar o transporte público? " + (dinheiro >= 5.25 || cartao)) // Não ultilizar (,) em números quebrados e sim (.)

// 13: Pode ser contratada

let idd4 = 19
let exp = 1

console.log("Tem os requisitos para ser contratado? " + (idd4 >= 18 && exp >= 2))

// 14: Viagem

let idd5 = 20
let rg2 = true
let responsavel = true

console.log("Pode comprar a passagem? " + (idd5 >= 18 && rg2 || responsavel && rg2 ))
