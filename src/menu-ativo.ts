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
Descritivo: Menu principal que permite selecionar um dos 18 exercícios ou sair do programa.
*******************************************************************************/

/*
Explicação:
Este arquivo monta o menu principal solicitado no trabalho. O usuário escolhe uma
opção de 1 a 18 para executar um exercício. A opção 0 encerra o programa. Depois
da execução de cada exercício, o programa aguarda Enter e retorna ao menu.

Correção aplicada:
O título do exercício agora é exibido antes das instruções e antes de qualquer
entrada de dados. Assim, a tela sempre segue a ordem: título, instruções, dados
de entrada, resultado e pausa para voltar ao menu principal.
*/

import { fecharLeitura, pausar, perguntarInteiro } from "./input";
import { executarExercicio01 } from "./exercicio01";
import { executarExercicio02 } from "./exercicio02";
import { executarExercicio03 } from "./exercicio03";
import { executarExercicio04 } from "./exercicio04";
import { executarExercicio05 } from "./exercicio05";
import { executarExercicio06 } from "./exercicio06";
import { executarExercicio07 } from "./exercicio07";
import { executarExercicio08 } from "./exercicio08";
import { executarExercicio09 } from "./exercicio09";
import { executarExercicio10 } from "./exercicio10";
import { executarExercicio11 } from "./exercicio11";
import { executarExercicio12 } from "./exercicio12";
import { executarExercicio13 } from "./exercicio13";
import { executarExercicio14 } from "./exercicio14";
import { executarExercicio15 } from "./exercicio15";
import { executarExercicio16 } from "./exercicio16";
import { executarExercicio17 } from "./exercicio17";
import { executarExercicio18 } from "./exercicio18";

type Exercicio = {
  titulo: string;
  instrucao: string;
  executar: () => Promise<void>;
};

const exercicios = new Map<number, Exercicio>([
  [
    1,
    {
      titulo: "Soma de dois números",
      instrucao: "Digite dois números inteiros. O programa exibirá a soma entre eles.",
      executar: executarExercicio01,
    },
  ],
  [
    2,
    {
      titulo: "Verificar par ou ímpar",
      instrucao: "Digite um número inteiro. O programa informará se ele é par ou ímpar.",
      executar: executarExercicio02,
    },
  ],
  [
    3,
    {
      titulo: "Calcular média de três notas",
      instrucao: "Digite três notas. O programa calculará e exibirá a média aritmética.",
      executar: executarExercicio03,
    },
  ],
  [
    4,
    {
      titulo: "Converter Celsius para Fahrenheit",
      instrucao: "Digite uma temperatura em Celsius. O programa converterá para Fahrenheit.",
      executar: executarExercicio04,
    },
  ],
  [
    5,
    {
      titulo: "Exibir números pares de 1 a 20",
      instrucao: "O programa exibirá automaticamente os números pares existentes entre 1 e 20.",
      executar: executarExercicio05,
    },
  ],
  [
    6,
    {
      titulo: "Ler 5 números e armazenar em array",
      instrucao: "Digite cinco números. Eles serão armazenados em um array e exibidos no final.",
      executar: executarExercicio06,
    },
  ],
  [
    7,
    {
      titulo: "Encontrar maior número em um array",
      instrucao: "Digite cinco números. O programa verificará qual é o maior valor do array.",
      executar: executarExercicio07,
    },
  ],
  [
    8,
    {
      titulo: "Contar vogais em uma string",
      instrucao: "Digite uma frase ou palavra. O programa contará quantas vogais existem no texto.",
      executar: executarExercicio08,
    },
  ],
  [
    9,
    {
      titulo: "Calculadora simples",
      instrucao: "Digite dois números e escolha uma operação matemática: soma, subtração, multiplicação ou divisão.",
      executar: executarExercicio09,
    },
  ],
  [
    10,
    {
      titulo: "Ordenar array em ordem crescente",
      instrucao: "Digite cinco números. O programa ordenará o array em ordem crescente.",
      executar: executarExercicio10,
    },
  ],
  [
    11,
    {
      titulo: "Classe Pessoa",
      instrucao: "Digite nome e idade. O programa criará um objeto da classe Pessoa e exibirá seus atributos por métodos.",
      executar: executarExercicio11,
    },
  ],
  [
    12,
    {
      titulo: "Classe Aluno com herança",
      instrucao: "Digite nome, idade e matrícula. O programa criará um Aluno que herda dados e métodos da classe Pessoa.",
      executar: executarExercicio12,
    },
  ],
  [
    13,
    {
      titulo: "Interface Veiculo e classe Carro",
      instrucao: "Digite o modelo do carro e use o menu interno para acelerar, frear ou consultar a velocidade.",
      executar: executarExercicio13,
    },
  ],
  [
    14,
    {
      titulo: "Tabuada",
      instrucao: "Digite um número inteiro. O programa exibirá a tabuada desse número de 1 a 10.",
      executar: executarExercicio14,
    },
  ],
  [
    15,
    {
      titulo: "Calculadora de IMC",
      instrucao: "Digite peso em kg e altura em metros. O programa calculará o IMC e exibirá a classificação.",
      executar: executarExercicio15,
    },
  ],
  [
    16,
    {
      titulo: "Validar senha",
      instrucao: "Digite uma senha. O programa verificará se ela atende aos critérios mínimos de segurança.",
      executar: executarExercicio16,
    },
  ],
  [
    17,
    {
      titulo: "Jogo de adivinhação",
      instrucao: "Tente descobrir o número sorteado entre 1 e 100. O programa dará dicas de maior ou menor.",
      executar: executarExercicio17,
    },
  ],
  [
    18,
    {
      titulo: "Contar palavras em uma string",
      instrucao: "Digite uma frase. O programa contará quantas palavras existem no texto informado.",
      executar: executarExercicio18,
    },
  ],
]);

function mostrarMenu(): void {
  console.log("\n=== MENU DE EXERCÍCIOS ===");

  for (const [numero, exercicio] of exercicios) {
    console.log(`${numero} - ${exercicio.titulo}`);
  }

  console.log("0 - Sair");
}

function mostrarCabecalhoExercicio(numero: number, exercicio: Exercicio): void {
  console.log("\n============================================================");
  console.log(`EXERCÍCIO ${String(numero).padStart(2, "0")} - ${exercicio.titulo}`);
  console.log("============================================================");
  console.log(`Instruções: ${exercicio.instrucao}`);
  console.log("------------------------------------------------------------\n");
}

export async function iniciarMenu(): Promise<void> {
  let deveContinuar = true;

  while (deveContinuar) {
    mostrarMenu();
    const opcao = await perguntarInteiro("\nEscolha uma opção (0-18): ");

    if (opcao === 0) {
      console.log("Programa finalizado.");
      deveContinuar = false;
      continue;
    }

    const exercicioSelecionado = exercicios.get(opcao);

    if (!exercicioSelecionado) {
      console.log("Opção inválida. Escolha uma opção entre 0 e 18.");
      await pausar();
      continue;
    }

    mostrarCabecalhoExercicio(opcao, exercicioSelecionado);
    await exercicioSelecionado.executar();
    await pausar();
  }

  fecharLeitura();
}
