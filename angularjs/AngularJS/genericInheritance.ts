//型引数の制約（extends）と、ジェネリッククラスの継承
namespace genericInheritance {
	export interface IEntity {
		id: number;
	}

	export class Customer implements IEntity {
		constructor(public id: number, public name: string) { }
	}

	//TはIEntityを実装した型に限られるため、idを参照できる
	export class Repository<T extends IEntity> {
		protected items: T[] = [];

		add(item: T): void {
			this.items.push(item);
		}

		findById(id: number): T {
			return this.items.filter((item) => item.id === id)[0];
		}
	}

	//型引数を確定させて継承し、Customer専用の処理を足す
	export class CustomerRepository extends Repository<Customer> {
		names(): string[] {
			return this.items.map((item) => item.name);
		}
	}
}

(() => {
	var repository = new genericInheritance.CustomerRepository();
	repository.add(new genericInheritance.Customer(1, "abe"));
	repository.add(new genericInheritance.Customer(2, "kiyo"));

	var result = document.getElementById("result");
	result.textContent += "findById(2): " + repository.findById(2).name + "\n";
	result.textContent += "names: " + repository.names().join(", ") + "\n";
})();
