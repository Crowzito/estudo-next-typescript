// interface de classe recebe IClasse
interface IPerson {
  id: number;
  // protected name: string -> quando a classe recebe protected, nao pode ser definida pela interface
  // private age: number; -> mesma coisa com private

  sayMyName(): string;
}

// pra implementar a interface chama implements [nome-interface]
class Person implements IPerson {
  // convencional é a classe possuir readOnly, podendo mudar so pelo constructor
  readonly id: number;
  // a variavel so pode ser acessada dentro da sua classe ou subclasse
  protected name: string;
  // so pode ser acessada dentro da classe
  private age: number;

  // deve ser do mesmo tipo declarado na classe
  constructor(id: number, name: string, age: number) {
    this.id = id;
    this.name = name;
    this.age = age;
  }

  sayMyName(): string {
    return this.name;
  }
}

const person = new Person(1, "Jorge", 22);
// person.id = 2; erro por ser readOnly

class Employee extends Person {
  constructor(id: number, name: string, age: number) {
    // nao pode acessar o this.age por ser privado
    super(id, name, age)
  }

  whoAmI() {
    // return this.age nao consegue
    return this.name // pode, por ser protected
  }
}