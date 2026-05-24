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
Descritivo: Escreva um programa que ordene um array de números em ordem crescente.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio10 = executarExercicio10;
/*
Explicação:
O programa recebe 5 números e os guarda em um array. Depois utiliza sort() com
uma função de comparação numérica para ordenar corretamente em ordem crescente.
*/
const input_1 = require("./input");
async function executarExercicio10() {
    const numeros = [];
    for (let indice = 1; indice <= 5; indice++) {
        const numero = await (0, input_1.perguntarNumero)(`Digite o ${indice}º número: `);
        numeros.push(numero);
    }
    const ordenados = [...numeros].sort((a, b) => a - b);
    console.log(`Array original: [${numeros.join(", ")}]`);
    console.log(`Array em ordem crescente: [${ordenados.join(", ")}]`);
}
