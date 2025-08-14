function removerEspacos(texto) {
    return texto.trim();
  }
  
  
  const textoComEspacos = "   Olá, mundo!   ";
  const textoLimpo = removerEspacos(textoComEspacos);
  console.log(`'${textoLimpo}'`); 
  