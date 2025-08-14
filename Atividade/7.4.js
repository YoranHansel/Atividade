function obterChaves(obj) {
    return Object.keys(obj);
}


let pessoa = {
    nome: "João",
    idade: 25,
    profissao: "Engenheiro"
};

console.log(obterChaves(pessoa)); 