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
Descritivo: Escreva um programa que defina uma interface Veiculo com métodos acelerar() e
frear(), e implemente essa interface em uma classe Carro.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio13 = executarExercicio13;
/*
Explicação:
O programa define a interface Veiculo com os métodos obrigatórios acelerar() e
frear(). Depois, a classe Carro implementa essa interface e cria o comportamento
desses métodos alterando a velocidade atual. O usuário pode interagir com um menu
interno para acelerar, frear ou consultar o status do carro.
*/
const input_1 = require("./input");
class Carro {
    constructor(modelo) {
        this.modelo = modelo;
        this.velocidadeAtual = 0;
        this.velocidadeMaxima = 120;
        this.variacaoVelocidade = 10;
    }
    acelerar() {
        if (this.velocidadeAtual >= this.velocidadeMaxima) {
            console.log(`${this.modelo} já está na velocidade máxima de ${this.velocidadeMaxima} km/h.`);
            return;
        }
        this.velocidadeAtual = Math.min(this.velocidadeAtual + this.variacaoVelocidade, this.velocidadeMaxima);
        console.log(`${this.modelo} acelerou para ${this.velocidadeAtual} km/h.`);
    }
    frear() {
        if (this.velocidadeAtual === 0) {
            console.log(`${this.modelo} já está parado.`);
            return;
        }
        this.velocidadeAtual = Math.max(this.velocidadeAtual - this.variacaoVelocidade, 0);
        console.log(`${this.modelo} freou para ${this.velocidadeAtual} km/h.`);
    }
    exibirStatus() {
        console.log(`Modelo: ${this.modelo}`);
        console.log(`Velocidade atual: ${this.velocidadeAtual} km/h`);
        console.log(`Velocidade máxima configurada: ${this.velocidadeMaxima} km/h`);
    }
}
async function perguntarModeloCarro() {
    while (true) {
        const modelo = await (0, input_1.perguntar)("Digite o modelo do carro: ");
        if (modelo.length > 0) {
            return modelo;
        }
        console.log("Modelo inválido. O modelo do carro não pode ficar vazio.");
    }
}
function mostrarMenuCarro() {
    console.log("\nAções disponíveis para o carro:");
    console.log("1 - Acelerar");
    console.log("2 - Frear");
    console.log("3 - Exibir status");
    console.log("0 - Finalizar exercício");
}
async function executarExercicio13() {
    const modelo = await perguntarModeloCarro();
    const carro = new Carro(modelo);
    console.log("\nObjeto Carro criado com sucesso implementando a interface Veiculo.");
    carro.exibirStatus();
    let continuar = true;
    while (continuar) {
        mostrarMenuCarro();
        const opcao = await (0, input_1.perguntarInteiro)("Escolha uma ação para o carro (0-3): ");
        switch (opcao) {
            case 1:
                carro.acelerar();
                break;
            case 2:
                carro.frear();
                break;
            case 3:
                carro.exibirStatus();
                break;
            case 0:
                console.log("Exercício 13 finalizado.");
                continuar = false;
                break;
            default:
                console.log("Opção inválida. Escolha uma opção entre 0 e 3.");
                break;
        }
    }
}
