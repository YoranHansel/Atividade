function aplicarFuncao(func, valor) {
    return func(valor);
}


const dobrar = (x) => x * 2;
const resultado = aplicarFuncao(dobrar, 5);

console.log(resultado); 