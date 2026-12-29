"use strict";
var Menu;
(function (Menu) {
    //メールのサンプルデータ
    class Product {
        constructor(Id, Title, Description, Price) {
            this.Id = Id;
            this.Title = Title;
            this.Description = Description;
            this.Price = Price;
        }
        Id;
        Title;
        Description;
        Price;
    }
    class ListController {
        $scope;
        constructor($scope, $http) {
            this.$scope = $scope;
            $scope.statusMessage = "処理中";
            $http.get("http://localhost:6243/Products").then((response) => {
                $scope.products = response.data;
                $scope.statusMessage = null;
            }, (response) => {
                //サーバー（AngularJSServer）に接続できないときのstatusは0以下になる
                $scope.errorMessage = "error status:" + response.status;
                $scope.statusMessage = null;
            });
        }
    }
    Menu.ListController = ListController;
})(Menu || (Menu = {}));
