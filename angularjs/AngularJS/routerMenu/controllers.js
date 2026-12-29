"use strict";
var Menu;
(function (Menu) {
    //メールのサンプルデータ
    var Product = /** @class */ (function () {
        function Product(Id, Title, Description, Price) {
            this.Id = Id;
            this.Title = Title;
            this.Description = Description;
            this.Price = Price;
        }
        return Product;
    }());
    var ListController = /** @class */ (function () {
        function ListController($scope, $http) {
            this.$scope = $scope;
            $scope.statusMessage = "処理中";
            $http.get("http://localhost:6243/Products").then(function (response) {
                $scope.products = response.data;
                $scope.statusMessage = null;
            }, function (response) {
                //サーバー（AngularJSServer）に接続できないときのstatusは0以下になる
                $scope.errorMessage = "error status:" + response.status;
                $scope.statusMessage = null;
            });
        }
        return ListController;
    }());
    Menu.ListController = ListController;
})(Menu || (Menu = {}));
