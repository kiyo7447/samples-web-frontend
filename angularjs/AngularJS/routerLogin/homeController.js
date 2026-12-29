"use strict";
var login;
(function (login) {
    class HomeController {
        $scope;
        constructor($scope, $state) {
            this.$scope = $scope;
            $scope.logout = () => {
                //ログアウトの処理は、router.tsのlogoutで行う
                $state.go("logout");
            };
        }
    }
    login.HomeController = HomeController;
})(login || (login = {}));
