function converterParaNumero(str) {
    try {
      const num = Number(str);
      if (isNaN(num)) {
        throw new Error("Não é possível converter para número");
      }
      return num;
    } catch (error) {
      return `Erro: ${error.message}`;
    }
  }
  
  
  console.log(converterParaNumero("123"));   
  console.log(converterParaNumero("abc"));   
  