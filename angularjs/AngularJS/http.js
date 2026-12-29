"use strict";
var http;
(function (http) {
    class HttpController {
        $scope;
        constructor($scope, $http) {
            this.$scope = $scope;
            $scope.status = "";
            $scope.data = null;
            $scope.get = () => {
                const uri = "http.json";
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
            };
        }
    }
    http.HttpController = HttpController;
})(http || (http = {}));
angular.module("app", []).controller("httpController", ["$scope", "$http", http.HttpController]);
