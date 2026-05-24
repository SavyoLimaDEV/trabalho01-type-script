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
Descritivo: Escreva um programa que leia um número inteiro e informe se ele é par ou ímpar.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio02 = executarExercicio02;
/*
Explicação:
O programa usa o operador resto da divisão (%). Quando um número dividido por 2
tem resto 0, ele é par. Caso contrário, ele é ímpar.
*/
const input_1 = require("./input");
async function executarExercicio02() {
    const numero = await (0, input_1.perguntarInteiro)("Digite um número inteiro: ");
    const tipo = numero % 2 === 0 ? "par" : "ímpar";
    console.log(`O número ${numero} é ${tipo}.`);
}
