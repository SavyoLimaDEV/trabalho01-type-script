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
Descritivo: Escreva um programa que receba dois números inteiros e exiba a soma deles.
*******************************************************************************/

/*
Explicação:
O programa solicita dois números inteiros, soma os valores usando o operador +
e mostra o resultado no console.
*/

import { perguntarInteiro } from "./input";

export async function executarExercicio01(): Promise<void> {
  const primeiroNumero = await perguntarInteiro("Digite o primeiro número inteiro: ");
  const segundoNumero = await perguntarInteiro("Digite o segundo número inteiro: ");
  const soma = primeiroNumero + segundoNumero;

  console.log(`Resultado: ${primeiroNumero} + ${segundoNumero} = ${soma}`);
}
