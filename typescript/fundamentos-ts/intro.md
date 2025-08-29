# Typescript

### Tipagem Dinâmica e Estática:

- Tipagem Dinâmica...
  - o tipo da variável é associado com o valor e não é explicitamente declarado.
  - o tipo da variável pode ser alterado livremente durante a execução do código.

Exemplo: 
  let age;

  age = 21;
  typeof age // number

  age = '21'
  typeof age // string


- Tipagem Estática... (Java, C#, Rust, Go, Typescript)
  - o tipo de uma variável é explicitamente declarado;
  - o tipo não pode ser alterado durante a execução do código;
  - os valores assinalados de uma variável precisam respeitar seu tipo definido anteriormente

Exemplo:
  let age: number;

  age = 21
  typeof age // number

  age = '21' // Error: age must be of type number


## TODO CÓDIGO TYPESCRIPT É CONVERTIDO PARA SEU EQUIVALENTE EM JS PELO TSCOMPILER


# tsc --init

- tsc --init cria um arquivo de configuração
  - target: define a versão para que o arquivo ts vai ser compilado
  - tsc salva as config e compila tudo
  - module define o tipo de exportação
  - outdir é a pasta onde os arquivos compilados de js sejam jogados
  - rootdir é a localização dos arquivos typescript
  - removecomments retira os comentários
  - allowjs permite ter arquivos js no projeto e no src
  - checkjs verifica os erros em js tambem

  - padrão src possuindo toda a parte de desenvolvimento e dist (que sobe pro deploy) possuindo o código js 