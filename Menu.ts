import readlineSync from "readline-sync";
import { ProdutoController } from "./src/model/controller/ProdutoController";
import { Maquiagem } from "./src/model/Maquiagem";


const controller = new ProdutoController();


let opcao: number;


do {
  console.log("\x1b[35m%s\x1b[0m", "\n***** 💋 E-COMMERCE MakeMeUp 💋 *****");
  console.log("\x1b[33m%s\x1b[0m", "1 - Cadastrar Produto");
  console.log("\x1b[33m%s\x1b[0m", "2 - Listar Produtos");
  console.log("\x1b[33m%s\x1b[0m", "3 - Atualizar Produto");
  console.log("\x1b[31m%s\x1b[0m", "4 - Remover Produto");
  console.log("\x1b[36m%s\x1b[0m", "0 - Sair");
  console.log("\x1b[35m%s\x1b[0m", "**************************************");


  opcao = readlineSync.questionInt("Escolha uma opcao: ");


  switch (opcao) {
    case 1:
      const nome = readlineSync.question("Nome do produto: ");
      const preco = readlineSync.questionFloat("Preço do produto: ");
      const tipo = readlineSync.question("Tipo do produto: ");
      const novoProduto = new Maquiagem(0, nome, preco, tipo);
      controller.cadastrar(novoProduto);
      break;


    case 2:
      controller.listarTodos();
      break;


    case 3:
      const idAtualizar = readlineSync.questionInt("ID do produto que deseja atualizar: ");
      const nomeAtualizado = readlineSync.question("Novo nome: ");
      const precoAtualizado = readlineSync.questionFloat("Novo preço: ");
      const tipoAtualizado = readlineSync.question("Novo tipo: ");
      const produtoAtualizado = new Maquiagem(idAtualizar, nomeAtualizado, precoAtualizado, tipoAtualizado);
      controller.atualizar(produtoAtualizado);
      break;


    case 4:
      // Remover Produto
      const idRemover = readlineSync.questionInt("ID do produto que deseja remover: ");
      controller.deletar(idRemover);
      break;


    case 0:
      console.log("\x1b[36m%s\x1b[0m", "\nSaindo do sistema... Até mais! 💖");
      break;


    default:
      console.log("\x1b[31m%s\x1b[0m", "\nOpção inválida! Tente novamente.");
  }
} while (opcao !== 0);