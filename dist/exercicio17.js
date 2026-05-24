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
Descritivo: Desenvolva um jogo onde o computador sorteie um número entre 1 e 100, e o
usuário tente adivinhá-lo com dicas de maior ou menor.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio17 = executarExercicio17;
/*
Explicação:
O programa sorteia um número aleatório entre 1 e 100. Enquanto o usuário não
acertar, o programa compara o palpite com o número sorteado e informa se o número
correto é maior ou menor.
*/
const input_1 = require("./input");
async function executarExercicio17() {
    const numeroSorteado = Math.floor(Math.random() * 100) + 1;
    let tentativas = 0;
    console.log("Tente adivinhar o número sorteado entre 1 e 100.");
    while (true) {
        const palpite = await (0, input_1.perguntarInteiro)("Digite seu palpite: ");
        tentativas++;
        if (palpite < 1 || palpite > 100) {
            console.log("Digite um número entre 1 e 100.");
            continue;
        }
        if (palpite === numeroSorteado) {
            console.log(`Parabéns! Você acertou em ${tentativas} tentativa(s).`);
            break;
        }
        if (palpite < numeroSorteado) {
            console.log("Dica: o número sorteado é maior.");
        }
        else {
            console.log("Dica: o número sorteado é menor.");
        }
    }
}
