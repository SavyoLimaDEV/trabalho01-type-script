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
Descritivo: Escreva um programa que solicite um número inteiro e exiba sua tabuada de 1 a
10.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio14 = executarExercicio14;
/*
Explicação:
O programa recebe um número inteiro e usa um laço for para multiplicar esse número
pelos valores de 1 até 10, exibindo a tabuada completa.
*/
const input_1 = require("./input");
async function executarExercicio14() {
    const numero = await (0, input_1.perguntarInteiro)("Digite um número inteiro para ver a tabuada: ");
    console.log(`\nTabuada do ${numero}:`);
    for (let multiplicador = 1; multiplicador <= 10; multiplicador++) {
        console.log(`${numero} x ${multiplicador} = ${numero * multiplicador}`);
    }
}
