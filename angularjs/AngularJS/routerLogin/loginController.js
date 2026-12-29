"use strict";
/// <reference path="../router.ts" />
/// <reference path="../_all.ts" />
var login;
(function (login) {
    var LoginController = /** @class */ (function () {
        function LoginController($scope, $state, userService) {
            this.$scope = $scope;
            $scope.login = function () {
                if (userService.login()) {
                    $state.go("/home");
                }
                else {
                }
            };
        }
        return LoginController;
    }());
    login.LoginController = LoginController;
})(login || (login = {}));
