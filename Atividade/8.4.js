function executarDuasVezes(fn) {
    fn();
    fn();
}


const dizerOla = () => console.log("Olá!");

executarDuasVezes(dizerOla);
