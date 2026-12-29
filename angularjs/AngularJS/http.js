"use strict";
var http;
(function (http) {
    var HttpController = /** @class */ (function () {
        function HttpController($scope, $http) {
            this.$scope = $scope;
            $scope.status = "";
            $scope.data = null;
            $scope.get = function () {
                var uri = "http.json";
                $http({
                    method: "GET",
                    url: uri
                }).then(function (response) {
                    //JSONは$httpがオブジェクトに変換して返す
                    console.log("http success.");
                    $scope.status = response.status.toString();
                    $scope.data = response.data;
                }, function (response) {
                    console.log("http error.");
                    $scope.status = response.status.toString();
                    $scope.data = response.data;
                });
            };
        }
        return HttpController;
    }());
    http.HttpController = HttpController;
})(http || (http = {}));
angular.module("app", []).controller("httpController", ["$scope", "$http", http.HttpController]);
