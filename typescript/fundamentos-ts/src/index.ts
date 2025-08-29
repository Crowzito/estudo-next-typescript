// tipos basicos

let age: number = 5;

const nome: string = "felipe";

const bool: boolean = true;

// permite qualquer tipo de entrada ou variação
let idk: any = 5;
idk = "a";

// pra definir uma lista com valores, adicionar o tipo da lista com [] ou {} apos a tipagem
const ids: number[] = [1, 2, 3, 4, 5];

// Tupla
const person: [number, string] = [1, "String"];
const people: [number, string][] = [
  [1, "A"],
  [2, "B"],
];

// Intersections
// quando quer q a variavel possa possuir um tipo ou outro
const idProduto: string | number | false = "1";

// Enum
// situacoes com um valor atribuido a outro valor
enum Direction {
  Up = 1,
  Down = 2,
  Left = "Esquerda",
  Right = "Direita",
}

Direction.Up; // retorna 1

// Type Assertions
// quer tratar uma variavel como se fosse de outro tipo
const productName: any = "Boné";

// pode apenas tipar e depois declarar
let productNew = productName as string;

// forma mais moderna
let itemId = <string>productName;

console.log(age);
