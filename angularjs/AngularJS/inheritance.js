"use strict";
//classのメソッドは列挙されない（ES2015以降）ため、_.extend()やfor...inではコピーできない。
//prototypeに直接定義する。
Object.defineProperty(Date.prototype, "toIntDate", {
    value: function () {
        const month = String(this.getMonth() + 1).padStart(2, "0");
        const day = String(this.getDate()).padStart(2, "0");
        return Number(`${this.getFullYear()}${month}${day}`);
    }
});
console.log(new Date().toIntDate());
var inheritance;
(function (inheritance) {
    class InheritanceController {
        $scope;
        constructor($scope) {
            this.$scope = $scope;
            $scope.date = 123;
            $scope.getDate = () => {
                return new Date().toIntDate();
            };
        }
    }
    inheritance.InheritanceController = InheritanceController;
})(inheritance || (inheritance = {}));
angular.module("app", []).controller("inheritanceController", inheritance.InheritanceController);
