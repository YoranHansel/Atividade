let numero = 1;
let soma = 0;

while (numero <= 100) {
    if (numero % 2 === 0) {
        soma += numero;
    }
    numero++;
}

console.log("A soma dos números pares de 1 a 100 é: " + soma);