"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var empresa_1 = __importDefault(require("./model/empresa"));
var endereco_1 = __importDefault(require("./model/endereco"));
var funcionario_1 = __importDefault(require("./model/funcionario"));
var telefone_1 = __importDefault(require("./model/telefone"));
var descritor_1 = __importDefault(require("./model/descritor"));
var enderecoEmpresa = new endereco_1.default(0, "Rua Zero", "Bairro dos Campos", "Caçapava");
var telefoneFuncionario1 = new telefone_1.default("11", "99999-88888");
var funcionario1 = new funcionario_1.default("João Bobo", "1", "123.456.780-99", enderecoEmpresa, telefoneFuncionario1);
var funcionarios = [funcionario1];
var empresa = new empresa_1.default("EMpres Raz", "Emprez Fant", "11.222.333/0001-11", enderecoEmpresa, funcionarios);
var descritor = new descritor_1.default();
descritor.descrever(empresa);
