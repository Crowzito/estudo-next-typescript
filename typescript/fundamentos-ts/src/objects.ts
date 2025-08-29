// Type
// objeto que definimos as propriedades e tipos de cada propriedade

// cria um tipo como objeto definindo as propriedades e tipagem
type Order = {
  productId: string;
  price: number;
};

type User = {
  firstName: string;
  age: number;
  email: string;

  // ao colocar interrogacao depois do nome torna a propriedade vira opcional
  password?: string;

  // posso guardar uma propriedade com outro objeto
  orders: Order[];

  // propriedades podem ser funcao tambem
  register(): string;
};

// ao chamar o vscode automaticamente mostra quais as propriedades que devem ser usadas
// as propriedades são obrigatorias pra fechar o objeto exceto se:
const user: User = {
  firstName: "Pedro",
  age: 22,
  email: "vpvictorpedro2@gmail.com",

  // abrir chaves e completar com sugestao
  orders: [{ productId: "1", price: 22 }],

  // chamando a funcao
  register() {
    return "a";
  },
};

// quando usar uma propriedade opcional, pode retornar um nulo, ja que password eh opcional
user.password;

// pode definir que parametros de função podem ser opcionais tambem
const printLog = (pass?: string) => {};

// botando exclamacao retira a propriedade de undefined
printLog(user.password!);

// Unions
type Authors = {
  book: string[];
};

// une o type User e Authors
const author: Authors & User = {
  age: 2,
  book: ["a", "b"],
  email: "a",
  firstName: "art",

  // lista de strings pode ser vazia
  orders: [],

  register() {
    return "a";
  },
};

// Interfaces
// pra criar chama interface, passa o nome e abre chave
interface civilState {
  // apenas leitura, nao permitindo alteracao
  readonly lastName: string;
  civilState: string;
}

const john: civilState = {
  lastName: "Jhones",
  civilState: "single",
};

// john.lastName = '12' retorna erro por ser readOnly

interface soldier {
  age: number;
  squad: string;

  greeting(): string
}

const servant: civilState & soldier = {
  lastName: "Jones",
  age: 21,
  squad: "Plumbers",
  civilState: "Married",

  greeting() {
    return "YES SUR!!"
  },
};

// type pode assinar uma intersection
type Grade = number | string;

const grade: Grade = 1;
