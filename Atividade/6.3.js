function removerNullOuUndefined(array) {
    return array.filter(valor => valor !== null && valor !== undefined);
}


let valores = [1, null, 2, undefined, 3, null, 4];
let resultado = removerNullOuUndefined(valores);

console.log(resultado);