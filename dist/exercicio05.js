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
Descritivo: Escreva um programa que exiba apenas os números pares de 1 a 20.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio05 = executarExercicio05;
/*
Explicação:
O programa percorre os números de 1 até 20 usando um laço for. Em cada número,
verifica se o resto da divisão por 2 é igual a 0. Se for, o número é par.
*/
async function executarExercicio05() {
    const pares = [];
    for (let numero = 1; numero <= 20; numero++) {
        if (numero % 2 === 0) {
            pares.push(numero);
        }
    }
    console.log(`Números pares de 1 a 20: ${pares.join(", ")}`);
}
