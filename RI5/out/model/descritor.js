"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var empresa_1 = __importDefault(require("./empresa"));
var funcionario_1 = __importDefault(require("./funcionario"));
var telefone_1 = __importDefault(require("./telefone"));
var endereco_1 = __importDefault(require("./endereco"));
var Descritor = /** @class */ (function () {
    function Descritor() {
    }
    Descritor.prototype.descrever = function (obj) {
        var _this = this;
        if (obj instanceof empresa_1.default) {
            console.log("Raz\u00E3o social: ".concat(obj.razaoSocial));
            console.log("Nome fantasia: ".concat(obj.nomeFantasia));
            console.log("CNPJ: ".concat(obj.cnpj));
            console.log("Endere\u00E7o:");
            this.descrever(obj.endereco);
            console.log("\nFuncionários:");
            obj.funcionarios.forEach(function (f) {
                _this.descrever(f);
            });
        }
        else if (obj instanceof funcionario_1.default) {
            console.log("Nome: ".concat(obj.nome));
            console.log("Matr\u00EDcula: ".concat(obj.matricula));
            console.log("CPF: ".concat(obj.cpf));
            this.descrever(obj.endereco);
            this.descrever(obj.telefone);
        }
        else if (obj instanceof endereco_1.default) {
            console.log("Rua: ".concat(obj.rua, " Bairro: ").concat(obj.bairro, " Cidade: ").concat(obj.cidade, " Numero: ").concat(obj.numero));
        }
        else if (obj instanceof telefone_1.default) {
            console.log("(".concat(obj.ddd, ") ").concat(obj.numero));
        }
        else {
            console.log("Tipo não reconhecido:", obj);
        }
    };
    return Descritor;
}());
exports.default = Descritor;
