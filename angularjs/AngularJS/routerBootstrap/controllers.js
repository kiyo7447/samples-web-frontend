"use strict";
var Bootstrap;
(function (Bootstrap) {
    class MainCtrl {
        $scope;
        constructor($scope, $http, $location, $window) {
            this.$scope = $scope;
            $scope.go = (path) => {
                $location.path(path);
            };
            $scope.alert = (msg) => {
                $window.alert(msg);
            };
        }
    }
    Bootstrap.MainCtrl = MainCtrl;
})(Bootstrap || (Bootstrap = {}));
