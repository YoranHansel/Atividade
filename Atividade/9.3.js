function contarAteZero(n) {
    if (n < 0) {
        return; 
    }
    console.log(n); 
    contarAteZero(n - 1); 
}


contarAteZero(5);
