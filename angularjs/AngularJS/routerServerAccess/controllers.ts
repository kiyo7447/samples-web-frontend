//このサンプルは、変数名が規約どおりではありません。
//ただしくないのですよ。
//なぜかって？
//ASP.NET MVC 5が正しいJSONを返すための簡単な仕組みがないからです。
//JsonFormatterを使っていないから、簡単には正しい形に出来ない。


namespace ServerAccess {
	"use strict";

	//メールのサンプルデータ
	class Product {

		constructor(Id: number, Title: string, Description: string, Price: number) {
			this.Id = Id;
			this.Title = Title;
			this.Description = Description;
			this.Price = Price;
		}

		Id: number;
		Title: string;
		Description: string;
		Price: number;
	}


    interface IListScope extends ng.IScope {
        products: Product[];
		errorMessage: string | null;
		statusMessage: string | null;
    }

	export class ListController {
        constructor(private $scope: IListScope, $http: ng.IHttpService) {
			$scope.statusMessage = "処理中";
			//一連の処理は$qを使うべき
			$http.get<Product[]>("http://localhost:6243/Products").then((response) => {
				$scope.products = response.data;
				$scope.statusMessage = null;
			}, (response) => {
				//サーバー（AngularJSServer）に接続できないときのstatusは0以下になる
				$scope.errorMessage = "error status:" + response.status;
				$scope.statusMessage = null;
			});
        }
    }
}
