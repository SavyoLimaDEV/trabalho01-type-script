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
Descritivo: Faça um programa que converta uma temperatura em graus Celsius para Fahrenheit,
utilizando a fórmula: F = (C × 9/5) + 32.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio04 = executarExercicio04;
/*
Explicação:
O programa recebe a temperatura em graus Celsius e aplica a fórmula informada no
enunciado: F = (C × 9/5) + 32.
*/
const input_1 = require("./input");
async function executarExercicio04() {
    const celsius = await (0, input_1.perguntarNumero)("Digite a temperatura em Celsius: ");
    const fahrenheit = (celsius * 9) / 5 + 32;
    console.log(`${celsius.toFixed(2)}°C equivalem a ${fahrenheit.toFixed(2)}°F.`);
}
