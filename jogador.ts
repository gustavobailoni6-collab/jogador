class Jogador {
  nome: string;
  numero: number;

  constructor(nome: string, numero: number) {
    this.nome = nome;
    this.numero = numero;
  }

  registrar() {
    console.log(`Jogador ${this.nome} registrado com número ${this.numero}`);
  }
}

const jogador = new Jogador("Gustavo", 1);

jogador.registrar()
export { Jogador };
