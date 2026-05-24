/******************************************************************************
Curso: Tecnologia em Análise e Desenvolvimento de Sistemas
Disciplina: Programação Front-End
Professor: José Carlos Flores
Turma: ADS3B
Componentes:
Francisco Sanches / RA: 25340301-2
Laura Almeida Coelho / RA: 25178564-2
Leonardo Rygielski / RA: 25147199-2
Savyo Lima Paixão / RA: 25247901-2

Data: 24 de Maio de 2026
Descritivo: Escreva um programa que defina uma classe Pessoa com atributos nome e idade, e
métodos para exibir esses atributos.
*******************************************************************************/

/*
Explicação:
O programa define a classe Pessoa com dois atributos: nome e idade. A classe
possui construtor para receber os valores e métodos próprios para exibir cada
atributo e todos os dados juntos. O exercício demonstra o uso de classe,
atributos, construtor, encapsulamento simples e métodos em TypeScript.
*/

import { perguntar, perguntarInteiro } from "./input";

export class Pessoa {
  private nome: string;
  private idade: number;

  constructor(nome: string, idade: number) {
    this.nome = nome;
    this.idade = idade;
  }

  public exibirNome(): string {
    return `Nome: ${this.nome}`;
  }

  public exibirIdade(): string {
    return `Idade: ${this.idade} anos`;
  }

  public exibirDados(): string {
    return `${this.exibirNome()}\n${this.exibirIdade()}`;
  }
}

async function perguntarNomePessoa(): Promise<string> {
  while (true) {
    const nome = await perguntar("Digite o nome da pessoa: ");

    if (nome.length > 0) {
      return nome;
    }

    console.log("Nome inválido. O nome não pode ficar vazio.");
  }
}

async function perguntarIdadePessoa(): Promise<number> {
  while (true) {
    const idade = await perguntarInteiro("Digite a idade da pessoa: ");

    if (idade >= 0) {
      return idade;
    }

    console.log("Idade inválida. Digite uma idade igual ou maior que zero.");
  }
}

export async function executarExercicio11(): Promise<void> {
  const nome = await perguntarNomePessoa();
  const idade = await perguntarIdadePessoa();
  const pessoa = new Pessoa(nome, idade);

  console.log("\nObjeto Pessoa criado com sucesso.");
  console.log("\nDados exibidos pelos métodos da classe:");
  console.log(pessoa.exibirDados());
}
