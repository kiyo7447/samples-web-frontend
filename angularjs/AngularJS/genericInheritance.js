"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
//型引数の制約（extends）と、ジェネリッククラスの継承
var genericInheritance;
(function (genericInheritance) {
    var Customer = /** @class */ (function () {
        function Customer(id, name) {
            this.id = id;
            this.name = name;
        }
        return Customer;
    }());
    genericInheritance.Customer = Customer;
    //TはIEntityを実装した型に限られるため、idを参照できる
    var Repository = /** @class */ (function () {
        function Repository() {
            this.items = [];
        }
        Repository.prototype.add = function (item) {
            this.items.push(item);
        };
        Repository.prototype.findById = function (id) {
            return this.items.filter(function (item) { return item.id === id; })[0];
        };
        return Repository;
    }());
    genericInheritance.Repository = Repository;
    //型引数を確定させて継承し、Customer専用の処理を足す
    var CustomerRepository = /** @class */ (function (_super) {
        __extends(CustomerRepository, _super);
        function CustomerRepository() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        CustomerRepository.prototype.names = function () {
            return this.items.map(function (item) { return item.name; });
        };
        return CustomerRepository;
    }(Repository));
    genericInheritance.CustomerRepository = CustomerRepository;
})(genericInheritance || (genericInheritance = {}));
(function () {
    var repository = new genericInheritance.CustomerRepository();
    repository.add(new genericInheritance.Customer(1, "abe"));
    repository.add(new genericInheritance.Customer(2, "kiyo"));
    var result = document.getElementById("result");
    result.textContent += "findById(2): " + repository.findById(2).name + "\n";
    result.textContent += "names: " + repository.names().join(", ") + "\n";
})();
