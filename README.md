# Lista de Exercícios TypeScript - Programação Front-End

Projeto desenvolvido para o trabalho prático da disciplina **Programação Front-End**, utilizando **TypeScript puro** e execução pelo console.

O projeto possui um **menu principal com 18 exercícios**, opção `0 - Sair`, entrada de dados pelo usuário, resultado no console e retorno ao menu após pressionar **Enter**.

Nesta versão, o fluxo da tela foi corrigido para sempre aparecer nesta ordem:

```text
1. Título do exercício
2. Instruções do exercício
3. Solicitação dos dados de entrada
4. Resultado
5. Pausa para voltar ao menu principal
```

---


## Componentes do grupo

| Nome | RA |
|---|---|
| Francisco Sanches | 25340301-2 |
| Laura Almeida Coelho | 25178564-2 |
| Leonardo Rygielski | 25147199-2 |
| Savyo Lima Paixão | 25247901-2 |

---

## Tecnologias utilizadas

- **TypeScript**: linguagem usada para desenvolver os exercícios.
- **Node.js**: permite executar o JavaScript gerado pela compilação do TypeScript.
- **npm**: gerenciador de pacotes instalado junto com o Node.js.
- **VS Code**: editor recomendado para abrir, editar, compilar e executar o projeto.

O projeto usa **TypeScript puro**, sem framework.

---

## O que precisa instalar na máquina

Antes de rodar o projeto, instale:

1. **Node.js 18 ou superior**  
   Necessário para executar o projeto no console.

2. **npm**  
   Já vem junto com o Node.js. Será usado para instalar as dependências do projeto.

3. **Visual Studio Code**  
   Editor recomendado para abrir a pasta do projeto.

4. **Extensão do VS Code**  
   A extensão **TypeScript and JavaScript Language Features** já vem instalada por padrão no VS Code.

Não precisa instalar TypeScript globalmente. O TypeScript já está configurado como dependência do projeto e será instalado com `npm install`.

---

## Como abrir o projeto no VS Code

1. Extraia o arquivo `.zip` do projeto.
2. Abra o **VS Code**.
3. Clique em **File > Open Folder** ou **Arquivo > Abrir Pasta**.
4. Selecione a pasta do projeto.
5. Abra o terminal pelo menu **Terminal > New Terminal**.
6. Confira se o terminal está dentro da pasta do projeto, onde ficam os arquivos `package.json`, `tsconfig.json` e `README.md`.

---

## Como rodar o projeto já compilado

A pasta `dist` já foi incluída no projeto com os arquivos JavaScript compilados.

### Opção 1: rodar pelo arquivo executável do Windows

Na pasta principal do projeto, dê dois cliques no arquivo:

```text
EXECUTAR_PROJETO.bat
```

Também foi mantido o arquivo:

```text
executar-menu.bat
```

Os dois executam o mesmo menu usando o arquivo compilado `dist/index.js`.

### Opção 2: rodar pelo terminal

No terminal, dentro da pasta do projeto, execute:

```bash
node dist/index.js
```

Esse comando roda diretamente o arquivo compilado.

---

## Como instalar as dependências

Se quiser recompilar o projeto ou trabalhar no código TypeScript, rode:

```bash
npm install
```

Esse comando instala as dependências necessárias para a compilação, principalmente o TypeScript e os tipos do Node.js.

---

## Como compilar o projeto

Para transformar os arquivos `.ts` da pasta `src` em arquivos `.js` na pasta `dist`, execute:

```bash
npm run build
```

Esse comando usa a configuração do arquivo `tsconfig.json`.

---

## Como rodar depois de compilar

Depois da compilação, execute:

```bash
npm start
```

Esse comando executa:

```bash
node dist/index.js
```

---

## Comando único para compilar e rodar

Para compilar e rodar em sequência, execute:

```bash
npm run dev
```

Esse comando faz duas coisas:

1. Executa `npm run build` para compilar o TypeScript.
2. Executa `npm start` para abrir o menu no console.

---

## Como limpar os arquivos compilados

Para apagar a pasta `dist`, execute:

```bash
npm run clean
```

Depois, para gerar a pasta novamente:

```bash
npm run build
```

---

## Como usar o menu

Ao executar o projeto, será exibido um menu semelhante a este:

```text
=== MENU DE EXERCÍCIOS ===
1 - Soma de dois números
2 - Verificar par ou ímpar
3 - Calcular média de três notas
4 - Converter Celsius para Fahrenheit
5 - Exibir números pares de 1 a 20
6 - Ler 5 números e armazenar em array
7 - Encontrar maior número em um array
8 - Contar vogais em uma string
9 - Calculadora simples
10 - Ordenar array em ordem crescente
11 - Classe Pessoa
12 - Classe Aluno com herança
13 - Interface Veiculo e classe Carro
14 - Tabuada
15 - Calculadora de IMC
16 - Validar senha
17 - Jogo de adivinhação
18 - Contar palavras em uma string
0 - Sair
```

Digite o número do exercício desejado e pressione **Enter**.

Após escolher uma opção, o sistema mostra primeiro o título do exercício e depois as instruções. Exemplo:

```text
============================================================
EXERCÍCIO 11 - Classe Pessoa
============================================================
Instruções: Digite nome e idade. O programa criará um objeto da classe Pessoa e exibirá seus atributos por métodos.
------------------------------------------------------------
```

Depois que o exercício mostrar o resultado, pressione **Enter** novamente para voltar ao menu principal.

Para encerrar o programa, escolha a opção:

```text
0
```

---

## Correções feitas nos exercícios 11, 12 e 13

### Exercício 11 - Classe Pessoa

Foi criada uma classe `Pessoa` com:

- atributo `nome`;
- atributo `idade`;
- construtor;
- método `exibirNome()`;
- método `exibirIdade()`;
- método `exibirDados()`.

O programa solicita nome e idade, cria um objeto `Pessoa` e exibe os dados por meio dos métodos da classe.

### Exercício 12 - Classe Aluno com herança

Foi criada uma classe `Aluno` que herda de `Pessoa`.

A classe `Aluno` possui:

- atributos herdados de `Pessoa`;
- método herdado de `Pessoa`;
- atributo próprio `matricula`;
- método `exibirMatricula()`;
- sobrescrita do método `exibirDados()` para mostrar nome, idade e matrícula.

### Exercício 13 - Interface Veiculo e classe Carro

Foi criada uma interface `Veiculo` com os métodos obrigatórios:

- `acelerar()`;
- `frear()`.

A classe `Carro` implementa a interface `Veiculo` e possui um menu interno para:

- acelerar o carro;
- frear o carro;
- exibir o status do carro;
- finalizar o exercício.

---

## Estrutura do projeto

```text
projeto-typescript-corrigido/
├── .vscode/
│   ├── extensions.json
│   └── settings.json
├── dist/
│   ├── exercicio01.js
│   ├── exercicio02.js
│   ├── exercicio03.js
│   ├── exercicio04.js
│   ├── exercicio05.js
│   ├── exercicio06.js
│   ├── exercicio07.js
│   ├── exercicio08.js
│   ├── exercicio09.js
│   ├── exercicio10.js
│   ├── exercicio11.js
│   ├── exercicio12.js
│   ├── exercicio13.js
│   ├── exercicio14.js
│   ├── exercicio15.js
│   ├── exercicio16.js
│   ├── exercicio17.js
│   ├── exercicio18.js
│   ├── index.js
│   ├── input.js
│   └── menu-ativo.js
├── src/
│   ├── exercicio01.ts
│   ├── exercicio02.ts
│   ├── exercicio03.ts
│   ├── exercicio04.ts
│   ├── exercicio05.ts
│   ├── exercicio06.ts
│   ├── exercicio07.ts
│   ├── exercicio08.ts
│   ├── exercicio09.ts
│   ├── exercicio10.ts
│   ├── exercicio11.ts
│   ├── exercicio12.ts
│   ├── exercicio13.ts
│   ├── exercicio14.ts
│   ├── exercicio15.ts
│   ├── exercicio16.ts
│   ├── exercicio17.ts
│   ├── exercicio18.ts
│   ├── index.ts
│   ├── input.ts
│   └── menu-ativo.ts
├── .gitignore
├── EXECUTAR_PROJETO.bat
├── executar-menu.bat
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

---

## Função dos principais arquivos

### `src/index.ts`

Arquivo inicial da aplicação. Ele chama o menu principal.

### `src/menu-ativo.ts`

Arquivo responsável por:

- exibir o menu;
- receber a opção digitada pelo usuário;
- mostrar o título do exercício antes das instruções;
- chamar o exercício escolhido;
- retornar ao menu após pressionar Enter;
- encerrar o programa quando a opção `0` for escolhida.

### `src/input.ts`

Arquivo auxiliar para entrada de dados no console. Ele centraliza funções de leitura de texto, número e confirmação por Enter.

### `src/exercicio01.ts` até `src/exercicio18.ts`

Cada arquivo contém a solução de um exercício específico, com:

- cabeçalho do trabalho;
- explicação em comentário;
- código do exercício em TypeScript.

### `dist/`

Pasta com os arquivos JavaScript já compilados. Ela permite rodar o projeto com:

```bash
node dist/index.js
```

### `EXECUTAR_PROJETO.bat` e `executar-menu.bat`

Arquivos de execução rápida para Windows. Eles abrem o menu já compilado.

---

## Lista de exercícios implementados

1. Soma de dois números inteiros.
2. Verificação de número par ou ímpar.
3. Média de três notas.
4. Conversão de Celsius para Fahrenheit.
5. Exibição dos números pares de 1 a 20.
6. Leitura de 5 números e armazenamento em array.
7. Identificação do maior número em um array.
8. Contagem de vogais em uma string.
9. Calculadora simples com quatro operações.
10. Ordenação de array em ordem crescente.
11. Classe `Pessoa` com nome, idade e métodos de exibição.
12. Classe `Aluno` herdando de `Pessoa` e adicionando matrícula.
13. Interface `Veiculo` implementada pela classe `Carro`.
14. Tabuada de 1 a 10.
15. Calculadora de IMC com classificação.
16. Validação de senha.
17. Jogo de adivinhação.
18. Contagem de palavras em uma string.

---

## Scripts disponíveis no `package.json`

| Comando | Função |
|---|---|
| `npm install` | Instala as dependências do projeto. |
| `npm run build` | Compila TypeScript para JavaScript na pasta `dist`. |
| `npm start` | Executa o projeto compilado. |
| `npm run dev` | Compila e executa o projeto. |
| `npm run clean` | Apaga a pasta `dist`. |

---

## Como enviar para o GitHub

Na pasta do projeto, execute:

```bash
git init
git add .
git commit -m "feat - adicionar lista de exercícios em TypeScript"
git branch -M main
git remote add origin LINK_DO_REPOSITORIO
git push -u origin main
```

Troque `LINK_DO_REPOSITORIO` pelo link do repositório criado no GitHub.

---

## O que não deve ser enviado

Não envie a pasta `node_modules`, porque ela é grande e pode ser recriada com:

```bash
npm install
```

A pasta `dist` foi mantida no projeto porque foi solicitado deixar uma versão já compilada para execução.

---

## Possíveis erros e soluções

### Erro: `node não é reconhecido`

O Node.js não está instalado ou não foi adicionado ao PATH do Windows.

Solução:

1. Instale o Node.js.
2. Feche e abra novamente o VS Code.
3. Teste no terminal:

```bash
node -v
```

---

### Erro: `npm não é reconhecido`

O npm não foi encontrado. Normalmente isso acontece quando o Node.js não foi instalado corretamente.

Solução:

1. Reinstale o Node.js.
2. Marque a opção de adicionar ao PATH, se aparecer durante a instalação.
3. Reinicie o VS Code.

---

### Erro: `tsc não é reconhecido`

Não precisa instalar `tsc` globalmente. Rode:

```bash
npm install
npm run build
```

---

### Erro: não aparece a pasta `dist`

A pasta `dist` é criada pela compilação. Rode:

```bash
npm run build
```

---

## Observação final

TypeScript não gera `.exe` diretamente neste tipo de projeto. O TypeScript compila para JavaScript. Por isso, o projeto já vem com a pasta `dist` compilada e com os arquivos `.bat`, que funcionam como executáveis no Windows para abrir o menu.
