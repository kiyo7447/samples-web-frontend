"use strict";
//このサンプルは、変数名が規約どおりではありません。
//ただしくないのですよ。
//なぜかって？
//ASP.NET MVC 5が正しいJSONを返すための簡単な仕組みがないからです。
//JsonFormatterを使っていないから、簡単には正しい形に出来ない。
var ServerAccess;
(function (ServerAccess) {
    "use strict";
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
            //一連の処理は$qを使うべき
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
    ServerAccess.ListController = ListController;
})(ServerAccess || (ServerAccess = {}));
