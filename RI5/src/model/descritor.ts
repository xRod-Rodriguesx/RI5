import Empresa from "./empresa";
import Funcionario from "./funcionario";
import Telefone from "./telefone";
import Endereco from "./endereco";
export default class Descritor {
  descrever(obj: any): void {
    if (obj instanceof Empresa) {
      console.log(`Razão social: ${obj.razaoSocial}`);
      console.log(`Nome fantasia: ${obj.nomeFantasia}`);
      console.log(`CNPJ: ${obj.cnpj}`);
      console.log(`Endereço:`);
      this.descrever(obj.endereco);

      console.log("\nFuncionários:");
      obj.funcionarios.forEach((f: Funcionario) => {
        this.descrever(f);
      });
    }

    else if (obj instanceof Funcionario) {
      console.log(`Nome: ${obj.nome}`);
      console.log(`Matrícula: ${obj.matricula}`);
      console.log(`CPF: ${obj.cpf}`);
      this.descrever(obj.endereco);
      this.descrever(obj.telefone);
    }

    else if (obj instanceof Endereco) {
      console.log(
        `Rua: ${obj.rua} Bairro: ${obj.bairro} Cidade: ${obj.cidade} Numero: ${obj.numero}`
      );
    }

    else if (obj instanceof Telefone) {
      console.log(`(${obj.ddd}) ${obj.numero}`);
    }

    else {
      console.log("Tipo não reconhecido:", obj);
    }
  }
}