"use strict";
var DateCommon = /** @class */ (function () {
    function DateCommon() {
    }
    DateCommon.prototype.toIntDate = function () {
        var t = this;
        return parseInt(t.getFullYear() + ("0" + (t.getMonth() + 1)).slice(-2) + ("0" + t.getDate()).slice(-2), 10);
        //return 123;
    };
    return DateCommon;
}());
_.extend(Date.prototype, DateCommon.prototype);
var d = new Date();
console.log(d.toIntDate());
var inheritance;
(function (inheritance) {
    var InheritanceController = /** @class */ (function () {
        function InheritanceController($scope) {
            this.$scope = $scope;
            $scope.date = 123;
            $scope.getDate = function () {
                return new Date().toIntDate();
            };
        }
        return InheritanceController;
    }());
    inheritance.InheritanceController = InheritanceController;
})(inheritance || (inheritance = {}));
angular.module("app", []).controller("inheritanceController", inheritance.InheritanceController);
