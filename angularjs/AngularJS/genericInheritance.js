"use strict";
//型引数の制約（extends）と、ジェネリッククラスの継承
var genericInheritance;
(function (genericInheritance) {
    class Customer {
        id;
        name;
        constructor(id, name) {
            this.id = id;
            this.name = name;
        }
    }
    genericInheritance.Customer = Customer;
    //TはIEntityを実装した型に限られるため、idを参照できる
    class Repository {
        items = [];
        add(item) {
            this.items.push(item);
        }
        //見つからないときはundefinedを返す
        findById(id) {
            return this.items.find((item) => item.id === id);
        }
    }
    genericInheritance.Repository = Repository;
    //型引数を確定させて継承し、Customer専用の処理を足す
    class CustomerRepository extends Repository {
        names() {
            return this.items.map((item) => item.name);
        }
    }
    genericInheritance.CustomerRepository = CustomerRepository;
})(genericInheritance || (genericInheritance = {}));
(() => {
    const repository = new genericInheritance.CustomerRepository();
    repository.add(new genericInheritance.Customer(1, "abe"));
    repository.add(new genericInheritance.Customer(2, "kiyo"));
    const result = document.getElementById("result");
    result.textContent += "findById(2): " + repository.findById(2)?.name + "\n";
    result.textContent += "names: " + repository.names().join(", ") + "\n";
})();
