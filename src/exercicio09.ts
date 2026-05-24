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
Descritivo: Criar uma calculadora simples de quatro operações (+ - * /).
*******************************************************************************/

/*
Explicação:
O programa recebe dois números e uma operação matemática. Em seguida, usa switch
para selecionar a conta correta. Também impede divisão por zero.
*/

import { perguntar, perguntarNumero } from "./input";

export async function executarExercicio09(): Promise<void> {
  const primeiroNumero = await perguntarNumero("Digite o primeiro número: ");
  const segundoNumero = await perguntarNumero("Digite o segundo número: ");
  const operacao = await perguntar("Digite a operação (+, -, *, /): ");

  let resultado: number | null = null;

  switch (operacao) {
    case "+":
      resultado = primeiroNumero + segundoNumero;
      break;
    case "-":
      resultado = primeiroNumero - segundoNumero;
      break;
    case "*":
      resultado = primeiroNumero * segundoNumero;
      break;
    case "/":
      if (segundoNumero === 0) {
        console.log("Não é possível dividir por zero.");
        return;
      }
      resultado = primeiroNumero / segundoNumero;
      break;
    default:
      console.log("Operação inválida. Use apenas +, -, * ou /. ");
      return;
  }

  console.log(`Resultado: ${primeiroNumero} ${operacao} ${segundoNumero} = ${resultado}`);
}
