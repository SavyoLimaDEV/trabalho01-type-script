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
Descritivo: Escreva um programa que leia 5 números do usuário e os armazene em um array,
depois exiba todos os números.
*******************************************************************************/

/*
Explicação:
O programa cria um array vazio, solicita 5 números ao usuário, adiciona cada valor
ao array com push() e depois exibe todos os números armazenados.
*/

import { perguntarNumero } from "./input";

export async function executarExercicio06(): Promise<void> {
  const numeros: number[] = [];

  for (let indice = 1; indice <= 5; indice++) {
    const numero = await perguntarNumero(`Digite o ${indice}º número: `);
    numeros.push(numero);
  }

  console.log(`Números armazenados no array: [${numeros.join(", ")}]`);
}
