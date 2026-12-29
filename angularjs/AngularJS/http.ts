
namespace http {

	export interface IHttpController extends ng.IScope {

		status: string;
		data: any;
		get(): void;
	}

	export class HttpController {
		constructor(private $scope: IHttpController, $http: ng.IHttpService) {

			$scope.status = "";
			$scope.data = null;

			$scope.get = () => {
				var uri = "http.json";
				$http({
					method: "GET",
					url: uri
				}).then((response) => {
					//JSONは$httpがオブジェクトに変換して返す
					console.log("http success.");
					$scope.status = response.status.toString();
					$scope.data = response.data;
				}, (response) => {
					console.log("http error.");
					$scope.status = response.status.toString();
					$scope.data = response.data;
				});
			}
		}
	}
}

angular.module("app", []).controller("httpController", ["$scope", "$http", http.HttpController]);


 