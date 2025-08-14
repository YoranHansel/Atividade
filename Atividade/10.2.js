function arredondarNumero(numero) {
    const paraCima = Math.ceil(numero);
    const paraBaixo = Math.floor(numero);
    const maisProximo = Math.round(numero);
  
    return {
      paraCima,
      paraBaixo,
      maisProximo
    };
  }
  
  
  const numero = 4.7;
  const resultado = arredondarNumero(numero);
  console.log(resultado);
  
  