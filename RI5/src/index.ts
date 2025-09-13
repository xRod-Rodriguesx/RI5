import Empresa from "./model/empresa";
import Endereco from "./model/endereco";
import Funcionario from "./model/funcionario";
import Telefone from "./model/telefone";
import Descritor from "./model/descritor";

let enderecoEmpresa = new Endereco(0, "Rua Zero", "Bairro dos Campos", "Caçapava");
let telefoneFuncionario1 = new Telefone("11", "99999-88888");
let funcionario1 = new Funcionario("João Bobo", "1", "123.456.780-99", enderecoEmpresa, telefoneFuncionario1);

let funcionarios = [funcionario1];

let empresa = new Empresa("EMpres Raz", "Emprez Fant", "11.222.333/0001-11", enderecoEmpresa, funcionarios);

let descritor = new Descritor();
descritor.descrever(empresa);