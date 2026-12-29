"use strict";
var UIRouterEx;
(function (UIRouterEx) {
    "use strict";
    //メールのサンプルデータ
    class Product {
        constructor(id, title, description, price) {
            this.id = id;
            this.title = title;
            this.description = description;
            this.price = price;
        }
        id;
        title;
        description;
        price;
    }
    const contents = [{
            id: 0, title: "ほげほげ", description: "ほげ", price: 100
        }, {
            id: 1, title: "ふごふご", description: "ふご", price: 200
        }, {
            id: 2, title: "ふがふが", description: "ふが", price: 300
        }];
    class ListCtrl {
        $scope;
        constructor($scope, $http) {
            this.$scope = $scope;
            $scope.contents = contents;
        }
    }
    UIRouterEx.ListCtrl = ListCtrl;
    class DetailCtrl {
        $scope;
        $stateParams;
        //パラメータの順番はどちらでも動作する
        //        constructor(private $scope: IDetailScope, private $stateParams: IStateParams, $http: ng.IHttpService) {
        constructor($scope, $http, $stateParams) {
            this.$scope = $scope;
            this.$stateParams = $stateParams;
            $scope.detail = contents[$stateParams.detail_id];
        }
    }
    UIRouterEx.DetailCtrl = DetailCtrl;
})(UIRouterEx || (UIRouterEx = {}));
