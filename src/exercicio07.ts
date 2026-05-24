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
Descritivo: Escreva um programa que encontre o maior número em um array de inteiros.
*******************************************************************************/

/*
Explicação:
O programa lê 5 números inteiros, guarda todos em um array e usa Math.max para
identificar o maior valor entre os números informados.
*/

import { perguntarInteiro } from "./input";

export async function executarExercicio07(): Promise<void> {
  const numeros: number[] = [];

  for (let indice = 1; indice <= 5; indice++) {
    const numero = await perguntarInteiro(`Digite o ${indice}º número inteiro: `);
    numeros.push(numero);
  }

  const maiorNumero = Math.max(...numeros);

  console.log(`Array informado: [${numeros.join(", ")}]`);
  console.log(`Maior número do array: ${maiorNumero}`);
}
