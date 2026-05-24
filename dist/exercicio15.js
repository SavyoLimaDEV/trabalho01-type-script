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
Descritivo: Implemente uma calculadora de Índice de Massa Corporal (IMC) que receba peso
(kg) e altura (m) e exiba o resultado com a classificação correspondente.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio15 = executarExercicio15;
/*
Explicação:
O IMC é calculado dividindo o peso pela altura ao quadrado: IMC = peso / altura².
Depois, o programa classifica o resultado em faixas como abaixo do peso, normal,
sobrepeso e obesidade.
*/
const input_1 = require("./input");
function classificarImc(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    }
    if (imc < 25) {
        return "Peso normal";
    }
    if (imc < 30) {
        return "Sobrepeso";
    }
    if (imc < 35) {
        return "Obesidade grau I";
    }
    if (imc < 40) {
        return "Obesidade grau II";
    }
    return "Obesidade grau III";
}
async function executarExercicio15() {
    const peso = await (0, input_1.perguntarNumero)("Digite o peso em kg: ");
    const altura = await (0, input_1.perguntarNumero)("Digite a altura em metros. Exemplo: 1.75: ");
    if (peso <= 0 || altura <= 0) {
        console.log("Peso e altura devem ser maiores que zero.");
        return;
    }
    const imc = peso / (altura * altura);
    const classificacao = classificarImc(imc);
    console.log(`IMC: ${imc.toFixed(2)}`);
    console.log(`Classificação: ${classificacao}`);
}
