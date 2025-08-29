// funções

// posso definiar quais parametros uma familia de funções pode receber
// e quais valores pode retornar
interface MathFunc {
  // toda função que receber essa interface vai precisar de parametros number e devolve number tambem
  (x: number, y: number): number;
}

const sum: MathFunc = (a, b) => {
  return a + b;
};

const value = sum(2, 3);

// void
// uma função que nao tem nenhum retorno
const log = (message: string): void => {
  console.log(message);

  // retorna erro
  // return 2
};

const sub: MathFunc = (a, b) => {
  return a - b;
};
