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
Descritivo: Escreva um programa que receba dois números inteiros e exiba a soma deles.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio01 = executarExercicio01;
/*
Explicação:
O programa solicita dois números inteiros, soma os valores usando o operador +
e mostra o resultado no console.
*/
const input_1 = require("./input");
async function executarExercicio01() {
    const primeiroNumero = await (0, input_1.perguntarInteiro)("Digite o primeiro número inteiro: ");
    const segundoNumero = await (0, input_1.perguntarInteiro)("Digite o segundo número inteiro: ");
    const soma = primeiroNumero + segundoNumero;
    console.log(`Resultado: ${primeiroNumero} + ${segundoNumero} = ${soma}`);
}
