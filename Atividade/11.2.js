function verificarNumero(valor) {
    if (typeof valor !== 'number' || isNaN(valor)) {
      throw new Error("O argumento passado não é um número válido.");
    }
    return true; 
  }
  
  
  
  try {
    verificarNumero(42); 
    console.log("Número válido!");
  } catch (error) {
    console.log(error.message);
  }
  
  try {
    verificarNumero("texto"); 
  } catch (error) {
    console.log(error.message); 
  }
  