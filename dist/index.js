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
Descritivo: Arquivo principal da aplicação, responsável por iniciar o menu de exercícios.
*******************************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
/*
Explicação:
Este arquivo apenas inicia o menu principal. A separação deixa o projeto mais
organizado, pois o controle do menu fica em menu-ativo.ts e cada exercício fica
em seu próprio arquivo.
*/
const input_1 = require("./input");
const menu_ativo_1 = require("./menu-ativo");
(0, menu_ativo_1.iniciarMenu)().catch((erro) => {
    console.error("Ocorreu um erro inesperado na aplicação:", erro);
    (0, input_1.fecharLeitura)();
    process.exit(1);
});
