//組み込みのDateに、メソッドを追加する。
//すべてのコードに影響するため、実際の開発では関数として用意するほうが安全
interface Date {
	toIntDate(): number;
}

//classのメソッドは列挙されない（ES2015以降）ため、_.extend()やfor...inではコピーできない。
//prototypeに直接定義する。
Object.defineProperty(Date.prototype, "toIntDate", {
	value: function (this: Date): number {
		const month = String(this.getMonth() + 1).padStart(2, "0");
		const day = String(this.getDate()).padStart(2, "0");
		return Number(`${this.getFullYear()}${month}${day}`);
	}
});

console.log(new Date().toIntDate());





namespace inheritance {

	export interface IInheritanceController extends ng.IScope {
		date: number;
		getDate(): number;

	}

	export class InheritanceController {
		constructor(private $scope: IInheritanceController) {
			$scope.date = 123;
			$scope.getDate= ()=> {
				return new Date().toIntDate();

			}
		}
	}
}

angular.module("app", []).controller("inheritanceController", inheritance.InheritanceController);
