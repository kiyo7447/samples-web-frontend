"use strict";
var login;
(function (login) {
    var HomeController = /** @class */ (function () {
        function HomeController($scope, $state, userService) {
            this.$scope = $scope;
            $scope.logout = function () {
                userService.logout();
                $state.go("/login");
            };
        }
        return HomeController;
    }());
    login.HomeController = HomeController;
})(login || (login = {}));
