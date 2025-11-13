import readlinesync = require("readline-sync")
import Maquiagem = require("./src/model/Maquiagem");

const p1 = new Maquiagem.Maquiagem(1, "Batom Matte", 29.9, "Batom");
const p2 = new Maquiagem.Maquiagem(2, "Base Líquida", 59.9, "Base");

p1.visualizar();
p2.visualizar();

let opcao: number;

do{
    console.log("\n ***** 💋 E-COMMERCE MakeMeUp 💋 *****");
    console.log("                                                     ");
    console.log("1 - Cadastrar Produto");
    console.log("2 - Listar Produtos");
    console.log("3 - Comprar Produto");
    console.log("4 - Remover Produto");
    console.log("0 - Sair");
    console.log("                                                     ");
    console.log("*****************************************************");

  opcao = readlinesync.questionInt("Escolha uma opcao: ");

  switch (opcao) {

    case 1:
    console.log("\nCadastrando produto... ");
    break;

    case 2:
    console.log("\nListando produtos...");
    break;

    case 3:
    console.log("\n Comprando produto...");
    break;

    case 4:
    console.log("\n Removendo produto...");
    break;

    case 0: 
    console.log("\n Saindo...");
    break;

    default:
        console.log("\n Opcao Invalida!")

  }
}while (opcao !== 0);