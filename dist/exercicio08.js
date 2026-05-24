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
Descritivo: Escreva um programa que conte o número de vogais em uma string fornecida pelo
usuário.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio08 = executarExercicio08;
/*
Explicação:
O programa percorre cada caractere do texto informado e verifica se ele está na
lista de vogais. Também considera vogais acentuadas, deixando a solução mais
completa para textos em português.
*/
const input_1 = require("./input");
async function executarExercicio08() {
    const texto = await (0, input_1.perguntar)("Digite uma palavra ou frase: ");
    const vogais = "aáàãâeéêiíîoóôõuúüAÁÀÃÂEÉÊIÍÎOÓÔÕUÚÜ";
    let quantidade = 0;
    for (const caractere of texto) {
        if (vogais.includes(caractere)) {
            quantidade++;
        }
    }
    console.log(`Texto informado: ${texto}`);
    console.log(`Quantidade de vogais: ${quantidade}`);
}
