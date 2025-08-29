// passar tipos como parametros deixando a tipavel dinamica

// convencao nomear generic como T
// declara o generic com uma tag com nome e passar o parametro com o generic
// pode passar mais que um generic
const returnValue = <T, X, Z>(value: T): T => value;

// ao chamar a funcao, chama a tag e passa o tipo do parametro substituindo o nome da generic
const message = returnValue<string, boolean, number>("Hello World!");

const count = returnValue<number, boolean, number>(5);

function getFirstValueFromArray<Type>(array: Type[]) {
  return array[0];
}

const firstValueFromStringArray = getFirstValueFromArray<string>(["1", "2"]);
const firstValueFromNumberArray = getFirstValueFromArray<number>([1, 2]);

// Promises
// pra declarar que uma funcao retorna uma promise precisa de um generic
const returnPromise = async (): Promise<string> => {
  return "a";
};

// Classes
class GenericNumber<T> {
  zeroValue: T;
  sum: (x: T, y: T) => T;

  constructor(zeroValue: T, sum: (x: T, y: T) => T) {
    this.zeroValue = zeroValue;
    this.sum = sum;
  }
}

const myGenNum = new GenericNumber<number>(0, (x: number, y: number) => {
  return x + y;
});
