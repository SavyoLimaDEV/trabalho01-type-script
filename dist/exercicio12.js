"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio12 = executarExercicio12;
/*
Explicação:
O programa importa a classe Pessoa do exercício 11 e cria a classe Aluno usando
herança. Aluno herda os atributos e métodos de Pessoa e adiciona o atributo
matricula. O método exibirDados é sobrescrito para exibir também a matrícula,
mostrando na prática o funcionamento de herança e sobrescrita de método.
*/
const input_1 = require("./input");
const exercicio11_1 = require("./exercicio11");
class Aluno extends exercicio11_1.Pessoa {
    constructor(nome, idade, matricula) {
        super(nome, idade);
        this.matricula = matricula;
    }
    exibirMatricula() {
        return `Matrícula: ${this.matricula}`;
    }
    exibirDados() {
        return `${super.exibirDados()}\n${this.exibirMatricula()}`;
    }
}
async function perguntarNomeAluno() {
    while (true) {
        const nome = await (0, input_1.perguntar)("Digite o nome do aluno: ");
        if (nome.length > 0) {
            return nome;
        }
        console.log("Nome inválido. O nome do aluno não pode ficar vazio.");
    }
}
async function perguntarIdadeAluno() {
    while (true) {
        const idade = await (0, input_1.perguntarInteiro)("Digite a idade do aluno: ");
        if (idade >= 0) {
            return idade;
        }
        console.log("Idade inválida. Digite uma idade igual ou maior que zero.");
    }
}
async function perguntarMatriculaAluno() {
    while (true) {
        const matricula = await (0, input_1.perguntar)("Digite a matrícula do aluno: ");
        if (matricula.length > 0) {
            return matricula;
        }
        console.log("Matrícula inválida. A matrícula não pode ficar vazia.");
    }
}
async function executarExercicio12() {
    const nome = await perguntarNomeAluno();
    const idade = await perguntarIdadeAluno();
    const matricula = await perguntarMatriculaAluno();
    const aluno = new Aluno(nome, idade, matricula);
    console.log("\nObjeto Aluno criado com sucesso usando herança da classe Pessoa.");
    console.log("\nDados exibidos pelo método sobrescrito da classe Aluno:");
    console.log(aluno.exibirDados());
}
