class ItemMagico {
  constructor(id, nome, tipo, raridade, poder, preco, ativo) {
    this.id = id;
    this.nome = nome;
    this.tipo = tipo;
    this.raridade = raridade;
    this.poder = poder;
    this.preco = preco;
    this.ativo = ativo;
    this.cardHtml = `
        <h3>${this.nome}</h3>
        <p>Tipo:${this.tipo}</p>
        <p>Raridade:${this.raridade}</p>
        <p>Poder: ${this.poder}</p>
        <p>Preço: ${this.getPrecoFormatado()}</p>
        <button> Tentar Melhorar </button>
      `;
  }


    getPrecoFormatado() {
    let formatter = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
    return formatter.format(this.preco)
    }
    
    descrever() {
    return `${this.nome} (${this.raridade}) — Poder: ${this.poder} | Valor: ${this.getPrecoFormatado()}`;
  }
  
  criarCard(parent) {
    let card = document.createElement("div")
    card.innerHTML = this.cardHtml
    parent.appendChild(card)
    card.classList.add("card")
    }

}

const itens = [
  new ItemMagico(1, "Espada", "Arma", "Comum", 100, 50),
  new ItemMagico(2, "Armadura Diamante", "Armadura", "Épico", 150, 120),
  new ItemMagico(3, "Poção da Vida", "Poção", "Raro", 200, 200),
];

const inventario = document.querySelector(".inventario")
for (let i=0; i<itens.length; i++){
  itens[i].criarCard(inventario)
  console.log(itens[i])
}



