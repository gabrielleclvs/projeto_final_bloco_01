import { Produto } from "../Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {
    private listaProdutos: Produto[] = [];
    private proximoId: number = 1;

    public cadastrar(produto: Produto): void {
        produto["id"] = this.proximoId++; 
        this.listaProdutos.push(produto);
        console.log("\nProduto cadastrado com sucesso!");
    }


    public listarTodos(): void {
        if (this.listaProdutos.length === 0) {
            console.log("\n Nenhum produto cadastrado!");
            return;
        }
        console.log("\n🛍️ Lista de Produtos:");
        this.listaProdutos.forEach(p => p.visualizar());
    }

    public atualizar(produtoAtualizado: Produto): void {
        const index = this.listaProdutos.findIndex(p => p["id"] === produtoAtualizado["id"]);
        if (index !== -1) {
            this.listaProdutos[index] = produtoAtualizado;
            console.log("\nProduto atualizado com sucesso!");
        } else {
            console.log("\nProduto não encontrado!");
        }
    }

    public deletar(id: number): void {
        const index = this.listaProdutos.findIndex(p => p["id"] === id);
        if (index !== -1) {
            this.listaProdutos.splice(index, 1);
            console.log("\nProduto removido com sucesso!");
        } else {
            console.log("\nProduto não encontrado!");
        }
    }
}
