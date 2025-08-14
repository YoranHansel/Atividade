function aceitarApenasString(valor) {
    if (typeof valor !== 'string') {
      throw new Error("O argumento passado não é uma string.");
    }
    return true; 
  }
  
 
  
  try {
    aceitarApenasString("Olá, mundo!");
    console.log("Argumento válido!");
  } catch (error) {
    console.log(error.message);
  }
  
  try {
    aceitarApenasString(123);
  } catch (error) {
    console.log(error.message); 
  }
  