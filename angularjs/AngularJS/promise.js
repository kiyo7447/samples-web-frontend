"use strict";
var promise;
(function (promise_1) {
    class PromiseController {
        $scope;
        constructor($scope, $q, $timeout, $http) {
            this.$scope = $scope;
            $scope.date = 123;
            $scope.getDate = () => {
                return 567;
            };
            $scope.run = () => {
                console.log("run()1");
                const promise = $scope._aync($scope.name2);
                console.log("run()2");
                promise.then(
                //成功
                (msg) => {
                    console.log("成功:" + msg);
                    $scope.resolve = msg;
                    $scope.reject = "";
                    //$scope.notify = "";
                }, 
                //失敗
                (msg) => {
                    console.log("失敗:" + msg);
                    $scope.resolve = "";
                    $scope.reject = msg;
                    //$scope.notify = "";
                }, 
                //通知
                (msg) => {
                    console.log("通知:" + msg);
                    $scope.resolve = "";
                    $scope.reject = "";
                    $scope.notify = msg;
                });
                console.log("run()3");
            };
            $scope._aync = (n) => {
                console.log("_aync()1");
                const deferred = $q.defer();
                //ここでは通知ができません。
                deferred.notify("AsyncNoti1"); //これは意味が無い行となる
                $timeout(() => {
                    console.log("_aync()2");
                    deferred.notify("AsyncNoti2");
                    console.log("_aync()3");
                    if (this._check(n)) {
                        deferred.resolve("Hello, " + n);
                    }
                    else {
                        deferred.reject("NG, " + n);
                    }
                    console.log("_aync()4");
                }, 3000);
                console.log("_aync()5");
                return deferred.promise;
            };
        }
        _check(n) {
            if (n === undefined || n === null)
                return false;
            return n.length < 10;
        }
    }
    promise_1.PromiseController = PromiseController;
})(promise || (promise = {}));
/*
run()	1
_aync()	1
_aync()	5
run()	2
run()	3
_aync()	2
_aync()	3
_aync()	4
通知:AsyncNoti2		←これらが後で通知される
成功:Hello, aaa		←〃
 */
angular.module("app", []).controller("promiseController", ["$scope", "$q", "$timeout", "$http", promise.PromiseController]);
