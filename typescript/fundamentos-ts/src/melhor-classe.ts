class PessoaRefatorada {
  // mesma coisa que declarar classe e propriedade e botar this no constructor
  constructor(
    readonly id: number,
    protected nome: string,
    private idade: number
  ) {}
}
