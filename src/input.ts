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
Descritivo: Arquivo auxiliar para leitura e validação de dados digitados pelo usuário no
console.
*******************************************************************************/

/*
Explicação:
Este arquivo centraliza a entrada de dados do usuário usando o módulo nativo
readline do Node.js. Assim, todos os exercícios conseguem solicitar textos,
números inteiros, números decimais e pausas sem repetir código.
*/

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const leitor = readline.createInterface({ input, output });

export async function perguntar(mensagem: string): Promise<string> {
  const resposta = await leitor.question(mensagem);
  return resposta.trim();
}

export async function perguntarNumero(mensagem: string): Promise<number> {
  while (true) {
    const resposta = await perguntar(mensagem);
    const numero = Number(resposta.replace(",", "."));

    if (!Number.isNaN(numero) && Number.isFinite(numero)) {
      return numero;
    }

    console.log("Valor inválido. Digite um número válido.");
  }
}

export async function perguntarInteiro(mensagem: string): Promise<number> {
  while (true) {
    const numero = await perguntarNumero(mensagem);

    if (Number.isInteger(numero)) {
      return numero;
    }

    console.log("Valor inválido. Digite um número inteiro, sem casas decimais.");
  }
}

export async function pausar(): Promise<void> {
  await perguntar("\nPressione Enter para voltar ao Menu Principal...");
}

export function fecharLeitura(): void {
  leitor.close();
}
