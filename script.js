class ItemMagico {
  constructor(id, nome, tipo, raridade, poder, preco, ativo, imagem) {
    this.id = id;
    this.nome = nome;
    this.tipo = tipo;
    this.raridade = raridade;
    this.poder = poder;
    this.preco = preco;
    this.ativo = ativo;
    this.imagem = imagem; 
  }

  getPrecoFormatado() {
    let formatter = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
    return formatter.format(this.preco);
  }

  descrever() {
    return `${this.nome} (${this.raridade}) — Poder: ${this.poder} | Valor: ${this.getPrecoFormatado()}`;
  }

  tentarMelhorar() {
    const raridades = ["Comum", "Incomum", "Raro", "Épico", "Lendário"];
    const index = raridades.indexOf(this.raridade);

    if (index === raridades.length - 1) {
      alert(`${this.nome} já é Lendário!`);
      return;
    }

    const sucesso = Math.random() < 0.5;
    if (sucesso) {
      this.raridade = raridades[index + 1];
      this.poder *= 1.2;
      this.preco *= 1.5;
      alert(`Sucesso! ${this.nome} agora é ${this.raridade}!`);
    } else {
      alert(`Falha na melhoria de ${this.nome}.`);
    }

    atualizarInventario();
  }

  criarCard(parent) {
    let card = document.createElement("div");
    card.classList.add("card");

    const cores = {
      "Comum": "gray",
      "Incomum": "green",
      "Raro": "blue",
      "Épico": "purple",
      "Lendário": "gold",
    };
    card.style.borderColor = cores[this.raridade] || "#444";

 
    card.innerHTML = `
      <img src="${this.imagem}" alt="${this.nome}" class="item-img">
      <h3>${this.nome}</h3>
      <p>Tipo: ${this.tipo}</p>
      <p>Raridade: ${this.raridade}</p>
      <p>Poder: ${this.poder}</p>
      <p>Preço: ${this.getPrecoFormatado()}</p>
      <button onclick="itens[${this.id - 1}].tentarMelhorar()">Tentar Melhorar</button>
    `;

    parent.appendChild(card);
  }
}


const itens = [
  new ItemMagico(1, "Espada", "Arma", "Comum", 100, 50, false, "img/espada.jpeg"),
  new ItemMagico(2, "Armadura Diamante", "Armadura", "Épico", 150, 120, false, "img/armadura.jpeg"),
  new ItemMagico(3, "Poção da Vida", "Poção", "Raro", 200, 200, false, "img/pocao.jpeg"),
];

const inventario = document.querySelector(".inventario");

function atualizarInventario() {
  inventario.innerHTML = "";
  for (let i = 0; i < itens.length; i++) {
    itens[i].criarCard(inventario);
  }
}

atualizarInventario();
