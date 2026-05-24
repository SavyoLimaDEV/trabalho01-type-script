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
Descritivo: Escreva um programa que use herança para criar uma classe Aluno que herda de
Pessoa e adiciona um atributo matricula.
*******************************************************************************/

/*
Explicação:
O programa importa a classe Pessoa do exercício 11 e cria a classe Aluno usando
herança. Aluno herda os atributos e métodos de Pessoa e adiciona o atributo
matricula. O método exibirDados é sobrescrito para exibir também a matrícula,
mostrando na prática o funcionamento de herança e sobrescrita de método.
*/

import { perguntar, perguntarInteiro } from "./input";
import { Pessoa } from "./exercicio11";

class Aluno extends Pessoa {
  private matricula: string;

  constructor(nome: string, idade: number, matricula: string) {
    super(nome, idade);
    this.matricula = matricula;
  }

  public exibirMatricula(): string {
    return `Matrícula: ${this.matricula}`;
  }

  public override exibirDados(): string {
    return `${super.exibirDados()}\n${this.exibirMatricula()}`;
  }
}

async function perguntarNomeAluno(): Promise<string> {
  while (true) {
    const nome = await perguntar("Digite o nome do aluno: ");

    if (nome.length > 0) {
      return nome;
    }

    console.log("Nome inválido. O nome do aluno não pode ficar vazio.");
  }
}

async function perguntarIdadeAluno(): Promise<number> {
  while (true) {
    const idade = await perguntarInteiro("Digite a idade do aluno: ");

    if (idade >= 0) {
      return idade;
    }

    console.log("Idade inválida. Digite uma idade igual ou maior que zero.");
  }
}

async function perguntarMatriculaAluno(): Promise<string> {
  while (true) {
    const matricula = await perguntar("Digite a matrícula do aluno: ");

    if (matricula.length > 0) {
      return matricula;
    }

    console.log("Matrícula inválida. A matrícula não pode ficar vazia.");
  }
}

export async function executarExercicio12(): Promise<void> {
  const nome = await perguntarNomeAluno();
  const idade = await perguntarIdadeAluno();
  const matricula = await perguntarMatriculaAluno();
  const aluno = new Aluno(nome, idade, matricula);

  console.log("\nObjeto Aluno criado com sucesso usando herança da classe Pessoa.");
  console.log("\nDados exibidos pelo método sobrescrito da classe Aluno:");
  console.log(aluno.exibirDados());
}
