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
Descritivo: Menu principal que permite selecionar um dos 18 exercícios ou sair do programa.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.iniciarMenu = iniciarMenu;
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
const input_1 = require("./input");
const exercicio01_1 = require("./exercicio01");
const exercicio02_1 = require("./exercicio02");
const exercicio03_1 = require("./exercicio03");
const exercicio04_1 = require("./exercicio04");
const exercicio05_1 = require("./exercicio05");
const exercicio06_1 = require("./exercicio06");
const exercicio07_1 = require("./exercicio07");
const exercicio08_1 = require("./exercicio08");
const exercicio09_1 = require("./exercicio09");
const exercicio10_1 = require("./exercicio10");
const exercicio11_1 = require("./exercicio11");
const exercicio12_1 = require("./exercicio12");
const exercicio13_1 = require("./exercicio13");
const exercicio14_1 = require("./exercicio14");
const exercicio15_1 = require("./exercicio15");
const exercicio16_1 = require("./exercicio16");
const exercicio17_1 = require("./exercicio17");
const exercicio18_1 = require("./exercicio18");
const exercicios = new Map([
    [
        1,
        {
            titulo: "Soma de dois números",
            instrucao: "Digite dois números inteiros. O programa exibirá a soma entre eles.",
            executar: exercicio01_1.executarExercicio01,
        },
    ],
    [
        2,
        {
            titulo: "Verificar par ou ímpar",
            instrucao: "Digite um número inteiro. O programa informará se ele é par ou ímpar.",
            executar: exercicio02_1.executarExercicio02,
        },
    ],
    [
        3,
        {
            titulo: "Calcular média de três notas",
            instrucao: "Digite três notas. O programa calculará e exibirá a média aritmética.",
            executar: exercicio03_1.executarExercicio03,
        },
    ],
    [
        4,
        {
            titulo: "Converter Celsius para Fahrenheit",
            instrucao: "Digite uma temperatura em Celsius. O programa converterá para Fahrenheit.",
            executar: exercicio04_1.executarExercicio04,
        },
    ],
    [
        5,
        {
            titulo: "Exibir números pares de 1 a 20",
            instrucao: "O programa exibirá automaticamente os números pares existentes entre 1 e 20.",
            executar: exercicio05_1.executarExercicio05,
        },
    ],
    [
        6,
        {
            titulo: "Ler 5 números e armazenar em array",
            instrucao: "Digite cinco números. Eles serão armazenados em um array e exibidos no final.",
            executar: exercicio06_1.executarExercicio06,
        },
    ],
    [
        7,
        {
            titulo: "Encontrar maior número em um array",
            instrucao: "Digite cinco números. O programa verificará qual é o maior valor do array.",
            executar: exercicio07_1.executarExercicio07,
        },
    ],
    [
        8,
        {
            titulo: "Contar vogais em uma string",
            instrucao: "Digite uma frase ou palavra. O programa contará quantas vogais existem no texto.",
            executar: exercicio08_1.executarExercicio08,
        },
    ],
    [
        9,
        {
            titulo: "Calculadora simples",
            instrucao: "Digite dois números e escolha uma operação matemática: soma, subtração, multiplicação ou divisão.",
            executar: exercicio09_1.executarExercicio09,
        },
    ],
    [
        10,
        {
            titulo: "Ordenar array em ordem crescente",
            instrucao: "Digite cinco números. O programa ordenará o array em ordem crescente.",
            executar: exercicio10_1.executarExercicio10,
        },
    ],
    [
        11,
        {
            titulo: "Classe Pessoa",
            instrucao: "Digite nome e idade. O programa criará um objeto da classe Pessoa e exibirá seus atributos por métodos.",
            executar: exercicio11_1.executarExercicio11,
        },
    ],
    [
        12,
        {
            titulo: "Classe Aluno com herança",
            instrucao: "Digite nome, idade e matrícula. O programa criará um Aluno que herda dados e métodos da classe Pessoa.",
            executar: exercicio12_1.executarExercicio12,
        },
    ],
    [
        13,
        {
            titulo: "Interface Veiculo e classe Carro",
            instrucao: "Digite o modelo do carro e use o menu interno para acelerar, frear ou consultar a velocidade.",
            executar: exercicio13_1.executarExercicio13,
        },
    ],
    [
        14,
        {
            titulo: "Tabuada",
            instrucao: "Digite um número inteiro. O programa exibirá a tabuada desse número de 1 a 10.",
            executar: exercicio14_1.executarExercicio14,
        },
    ],
    [
        15,
        {
            titulo: "Calculadora de IMC",
            instrucao: "Digite peso em kg e altura em metros. O programa calculará o IMC e exibirá a classificação.",
            executar: exercicio15_1.executarExercicio15,
        },
    ],
    [
        16,
        {
            titulo: "Validar senha",
            instrucao: "Digite uma senha. O programa verificará se ela atende aos critérios mínimos de segurança.",
            executar: exercicio16_1.executarExercicio16,
        },
    ],
    [
        17,
        {
            titulo: "Jogo de adivinhação",
            instrucao: "Tente descobrir o número sorteado entre 1 e 100. O programa dará dicas de maior ou menor.",
            executar: exercicio17_1.executarExercicio17,
        },
    ],
    [
        18,
        {
            titulo: "Contar palavras em uma string",
            instrucao: "Digite uma frase. O programa contará quantas palavras existem no texto informado.",
            executar: exercicio18_1.executarExercicio18,
        },
    ],
]);
function mostrarMenu() {
    console.log("\n=== MENU DE EXERCÍCIOS ===");
    for (const [numero, exercicio] of exercicios) {
        console.log(`${numero} - ${exercicio.titulo}`);
    }
    console.log("0 - Sair");
}
function mostrarCabecalhoExercicio(numero, exercicio) {
    console.log("\n============================================================");
    console.log(`EXERCÍCIO ${String(numero).padStart(2, "0")} - ${exercicio.titulo}`);
    console.log("============================================================");
    console.log(`Instruções: ${exercicio.instrucao}`);
    console.log("------------------------------------------------------------\n");
}
async function iniciarMenu() {
    let deveContinuar = true;
    while (deveContinuar) {
        mostrarMenu();
        const opcao = await (0, input_1.perguntarInteiro)("\nEscolha uma opção (0-18): ");
        if (opcao === 0) {
            console.log("Programa finalizado.");
            deveContinuar = false;
            continue;
        }
        const exercicioSelecionado = exercicios.get(opcao);
        if (!exercicioSelecionado) {
            console.log("Opção inválida. Escolha uma opção entre 0 e 18.");
            await (0, input_1.pausar)();
            continue;
        }
        mostrarCabecalhoExercicio(opcao, exercicioSelecionado);
        await exercicioSelecionado.executar();
        await (0, input_1.pausar)();
    }
    (0, input_1.fecharLeitura)();
}
