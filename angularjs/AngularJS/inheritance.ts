


//基底クラスの拡張を無理やり実施
//Cool!
interface Date {
	toIntDate(): number;
}
class DateCommon {
	toIntDate(): number {
		var t: Date = <Date><any>this;
		return parseInt(t.getFullYear() + ("0" + (t.getMonth() + 1)).slice(-2) + ("0" + t.getDate()).slice(-2), 10);
		//return 123;
	}
}

_.extend(Date.prototype, DateCommon.prototype);
var d: Date = new Date();
console.log(d.toIntDate());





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


