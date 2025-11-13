import Produto = require("./Produto");

export class Maquiagem extends Produto.Produto {
    private tipo: string; // batom, base, sombra etc.

    constructor(id: number, nome: string, preco: number, tipo: string) {
        super(id, nome, preco);
        this.tipo = tipo;
    }

    public getTipo(): string {
        return this.tipo;
    }

    public setTipo(tipo: string): void {
        this.tipo = tipo;
    }

    public visualizar(): void {
        console.log("\n------💋 PRODUTO DE MAQUIAGEM ------");
        console.log("ID: " + this.getId());
        console.log("Nome: " + this.getNome());
        console.log("Preço: R$ " + this.getPreco());
        console.log("Tipo: " + this.tipo);
    }
}
