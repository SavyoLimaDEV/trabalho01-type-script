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
Descritivo: Arquivo auxiliar para leitura e validação de dados digitados pelo usuário no
console.
*******************************************************************************/
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.perguntar = perguntar;
exports.perguntarNumero = perguntarNumero;
exports.perguntarInteiro = perguntarInteiro;
exports.pausar = pausar;
exports.fecharLeitura = fecharLeitura;
/*
Explicação:
Este arquivo centraliza a entrada de dados do usuário usando o módulo nativo
readline do Node.js. Assim, todos os exercícios conseguem solicitar textos,
números inteiros, números decimais e pausas sem repetir código.
*/
const readline = __importStar(require("node:readline/promises"));
const node_process_1 = require("node:process");
const leitor = readline.createInterface({ input: node_process_1.stdin, output: node_process_1.stdout });
async function perguntar(mensagem) {
    const resposta = await leitor.question(mensagem);
    return resposta.trim();
}
async function perguntarNumero(mensagem) {
    while (true) {
        const resposta = await perguntar(mensagem);
        const numero = Number(resposta.replace(",", "."));
        if (!Number.isNaN(numero) && Number.isFinite(numero)) {
            return numero;
        }
        console.log("Valor inválido. Digite um número válido.");
    }
}
async function perguntarInteiro(mensagem) {
    while (true) {
        const numero = await perguntarNumero(mensagem);
        if (Number.isInteger(numero)) {
            return numero;
        }
        console.log("Valor inválido. Digite um número inteiro, sem casas decimais.");
    }
}
async function pausar() {
    await perguntar("\nPressione Enter para voltar ao Menu Principal...");
}
function fecharLeitura() {
    leitor.close();
}
