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
Descritivo: Escreva um programa que valide uma senha com pelo menos 8 caracteres, uma letra
maiúscula, uma letra minúscula e um número.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.executarExercicio16 = executarExercicio16;
/*
Explicação:
O programa valida a senha usando expressões regulares. Cada expressão verifica um
critério: tamanho mínimo, letra maiúscula, letra minúscula e número.
*/
const input_1 = require("./input");
async function executarExercicio16() {
    const senha = await (0, input_1.perguntar)("Digite uma senha para validação: ");
    const criterios = [
        { nome: "Pelo menos 8 caracteres", valido: senha.length >= 8 },
        { nome: "Pelo menos uma letra maiúscula", valido: /[A-ZÁÀÃÂÉÊÍÓÔÕÚÜ]/.test(senha) },
        { nome: "Pelo menos uma letra minúscula", valido: /[a-záàãâéêíóôõúü]/.test(senha) },
        { nome: "Pelo menos um número", valido: /\d/.test(senha) },
    ];
    const senhaValida = criterios.every((criterio) => criterio.valido);
    console.log(senhaValida ? "Senha válida." : "Senha inválida.");
    console.log("\nCritérios avaliados:");
    for (const criterio of criterios) {
        console.log(`${criterio.valido ? "✓" : "✗"} ${criterio.nome}`);
    }
}
