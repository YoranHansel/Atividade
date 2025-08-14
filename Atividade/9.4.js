function somaDosDigitos(n) {
    if (n === 0) {
        return 0; 
    }
    return (n % 10) + somaDosDigitos(Math.floor(n / 10)); 
}


console.log(somaDosDigitos(123)); 
console.log(somaDosDigitos(456)); 
