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
Descritivo: Desenvolva um programa que conte quantas palavras existem em uma string
fornecida pelo usuário.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio18 = executarExercicio18;
/*
Explicação:
O programa remove espaços extras no começo e no fim com trim(). Depois divide o
texto por um ou mais espaços usando split(/\s+/). O resultado é a quantidade de
palavras encontradas.
*/
const input_1 = require("./input");
async function executarExercicio18() {
    const texto = await (0, input_1.perguntar)("Digite uma frase: ");
    const palavras = texto.trim() === "" ? [] : texto.trim().split(/\s+/);
    console.log(`Texto informado: ${texto}`);
    console.log(`Quantidade de palavras: ${palavras.length}`);
}
