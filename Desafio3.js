class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque = "";

    if (this.tipo === "Mago") {
      ataque = "Bola de fogo";
    } else if (this.tipo === "Samurai") {
      ataque = "katana afiada";
    } else if (this.tipo === "Lutador") {
      ataque = "Chute voador";
    } else if (this.tipo === "Ninja") {
      ataque = "ataque furtivo";
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

// Exemplo de uso
const heroi1 = new Heroi("Merlin", 150, "mago");
heroi1.atacar();

const heroi2 = new Heroi("Jack", 30, "Samurai");
heroi2.atacar();
