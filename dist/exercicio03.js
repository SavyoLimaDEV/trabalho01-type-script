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
Descritivo: Escreva um programa que calcule a média de três notas fornecidas pelo usuário.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio03 = executarExercicio03;
/*
Explicação:
O programa recebe três notas, soma os valores e divide o total por 3 para obter
a média aritmética.
*/
const input_1 = require("./input");
async function executarExercicio03() {
    const nota1 = await (0, input_1.perguntarNumero)("Digite a primeira nota: ");
    const nota2 = await (0, input_1.perguntarNumero)("Digite a segunda nota: ");
    const nota3 = await (0, input_1.perguntarNumero)("Digite a terceira nota: ");
    const media = (nota1 + nota2 + nota3) / 3;
    console.log(`Média das notas: ${media.toFixed(2)}`);
}
