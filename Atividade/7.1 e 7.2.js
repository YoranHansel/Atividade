let pessoa ={
    
    nome: "João",
    idade: 20,
    profissao: "Carteiro"
}

for(propriedade in pessoa){
    console.log(`${propriedade}: ${pessoa[propriedade]}`);
}