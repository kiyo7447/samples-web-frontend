"use strict";
var Bootstrap;
(function (Bootstrap) {
    var MainCtrl = /** @class */ (function () {
        function MainCtrl($scope, $http, $location, $window) {
            this.$scope = $scope;
            $scope.go = function (path) {
                $location.path(path);
            };
            $scope.alert = function (msg) {
                $window.alert(msg);
            };
        }
        return MainCtrl;
    }());
    Bootstrap.MainCtrl = MainCtrl;
})(Bootstrap || (Bootstrap = {}));
