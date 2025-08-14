function somaRecursiva(n) {
    if (n === 1) {
        return 1; 
    }
    return n + somaRecursiva(n - 1); 
}


console.log(somaRecursiva(5)); 
console.log(somaRecursiva(10)); 