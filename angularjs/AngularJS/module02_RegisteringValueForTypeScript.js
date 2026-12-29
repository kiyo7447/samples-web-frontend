"use strict";
//http://qiita.com/zoetro/items/1aefa189cb54169f2cee
var module02;
(function (module02) {
    class CustomerStd {
        name = "";
        name2 = "a";
        city = "";
        getFullName() {
            return this.name2 + " " + this.city;
        }
    }
    module02.CustomerStd = CustomerStd;
    class module02_Controller {
        $scope;
        constructor($scope, Customer) {
            this.$scope = $scope;
            $scope.firstName = "John2";
            $scope.lastName = "Doe2";
            $scope.getFullName = () => {
                //ng
                //return $scope.customer.getFullName();
                //ok
                return $scope.firstName + " " + $scope.lastName;
                //OK
                //return $scope.customer.name2 + $scope.customer.city;
            };
            $scope.customer = Customer;
            //$scope.customer.name2 = "name..";
            //$scope.customer.city = "city..";
        }
    }
    module02.module02_Controller = module02_Controller;
})(module02 || (module02 = {}));
angular.module("main", [])
    //クラスではなくインスタンスを登録する。クラスを渡すと、プロパティもgetFullName()も使えない
    .value("Customer", new module02.CustomerStd())
    .controller("SimpleController", module02.module02_Controller);
