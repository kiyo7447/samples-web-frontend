"use strict";
var login;
(function (login) {
    class LoginController {
        $scope;
        constructor($scope, $state, userService) {
            this.$scope = $scope;
            $scope.login = () => {
                if (userService.login()) {
                    $state.go("home");
                }
            };
        }
    }
    login.LoginController = LoginController;
})(login || (login = {}));
