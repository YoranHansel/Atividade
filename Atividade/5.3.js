function VerificarNumeroPrimo(num) {
    if (num <= 1) {
        return "O número não é primo";
    }

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return "O número não é primo";
        }
    }

    return "O número é primo";
}

console.log(VerificarNumeroPrimo(12))