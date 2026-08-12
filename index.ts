
import * as readline from "readline-sync";
import { Jogador } from "./jogador";

console.log(" Cadrasto do jogador");
const nome = readline.question("Digite o nome do jogador:");
const nivel = parseInt(readline.question("Digite o nivel do jogador:"));

const jogador = new Jogador(nome, nivel);
jogador.registrar();

console.log("Jogador cadastrado com sucesso!");