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
Descritivo: Escreva um programa que defina uma classe Pessoa com atributos nome e idade, e
métodos para exibir esses atributos.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pessoa = void 0;
exports.executarExercicio11 = executarExercicio11;
/*
Explicação:
O programa define a classe Pessoa com dois atributos: nome e idade. A classe
possui construtor para receber os valores e métodos próprios para exibir cada
atributo e todos os dados juntos. O exercício demonstra o uso de classe,
atributos, construtor, encapsulamento simples e métodos em TypeScript.
*/
const input_1 = require("./input");
class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
    exibirNome() {
        return `Nome: ${this.nome}`;
    }
    exibirIdade() {
        return `Idade: ${this.idade} anos`;
    }
    exibirDados() {
        return `${this.exibirNome()}\n${this.exibirIdade()}`;
    }
}
exports.Pessoa = Pessoa;
async function perguntarNomePessoa() {
    while (true) {
        const nome = await (0, input_1.perguntar)("Digite o nome da pessoa: ");
        if (nome.length > 0) {
            return nome;
        }
        console.log("Nome inválido. O nome não pode ficar vazio.");
    }
}
async function perguntarIdadePessoa() {
    while (true) {
        const idade = await (0, input_1.perguntarInteiro)("Digite a idade da pessoa: ");
        if (idade >= 0) {
            return idade;
        }
        console.log("Idade inválida. Digite uma idade igual ou maior que zero.");
    }
}
async function executarExercicio11() {
    const nome = await perguntarNomePessoa();
    const idade = await perguntarIdadePessoa();
    const pessoa = new Pessoa(nome, idade);
    console.log("\nObjeto Pessoa criado com sucesso.");
    console.log("\nDados exibidos pelos métodos da classe:");
    console.log(pessoa.exibirDados());
}
