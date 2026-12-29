"use strict";
var UNITE;
(function (UNITE) {
    //ngRouteではなく、UI Routerを使う
    const app = angular.module("AMail", ["ngLocale", "ui.router"]);
    //認証を実際に行う場合は、サーバーへ問い合わせるため非同期になる
    class UserService {
        _isLogin = false;
        isLoggedIn() {
            return this._isLogin;
        }
        login() {
            this._isLogin = true;
            return this._isLogin;
        }
        logout() {
            this._isLogin = false;
        }
    }
    UNITE.UserService = UserService;
    app.service("userService", UserService);
    //URLとテンプレート、コントローラーの対応を指定する。
    //AngularJS 1.6以降は、リンクの先頭が「#!/」になる（1.5以前は「#/」）
    app.config(["$stateProvider", "$urlRouterProvider", ($stateProvider, $urlRouterProvider) => {
            const states = [
                { name: "menu", url: "/Menu", templateUrl: "routerMenu/menu.html" },
                //メールの一覧と詳細。詳細では、URLにパラメーターを付ける
                { name: "amailList", url: "/AMail", templateUrl: "routerAMail/list.html", controller: AMail.ListController },
                { name: "amailDetail", url: "/AMail/:id", templateUrl: "routerAMail/detail.html", controller: AMail.DetailController },
                //サーバーアクセス
                { name: "serverAccess", url: "/ServerAccess", templateUrl: "routerServerAccess/list.html", controller: ServerAccess.ListController },
                //UI Routerのサンプル
                { name: "uiRouterList", url: "/UIRouterEx/list", templateUrl: "routerUIRouterEx/list.html", controller: UIRouterEx.ListCtrl },
                { name: "uiRouterDetail", url: "/UIRouterEx/detail/:detail_id", templateUrl: "routerUIRouterEx/detail.html", controller: UIRouterEx.DetailCtrl },
                //入力のサンプル
                { name: "input", url: "/Input", templateUrl: "routerInput/input.html", controller: Input.InputController },
                //Bootstrapのサンプル
                { name: "bootstrap", url: "/Bootstrap", templateUrl: "routerBootstrap/bootstrap.html", controller: Bootstrap.MainCtrl },
                { name: "bmailList", url: "/BMail", templateUrl: "routerBootstrapMail/list.html", controller: BMail.ListController },
                { name: "bmailDetail", url: "/BMail/:id", templateUrl: "routerBootstrapMail/detail.html", controller: BMail.DetailController },
                //ログインのサンプル
                { name: "home", url: "/home", templateUrl: "routerLogin/home.html", controller: login.HomeController, isLoginRequired: true },
                { name: "login", url: "/login", templateUrl: "routerLogin/login.html", controller: login.LoginController },
                {
                    name: "logout",
                    url: "/logout",
                    //画面を持たず、ログアウトしてからログイン画面へ移る
                    redirectTo: (transition) => {
                        transition.injector().get("userService").logout();
                        return "login";
                    }
                }
            ];
            states.forEach((state) => $stateProvider.state(state));
            //どのURLにも一致しないときに表示する画面
            $urlRouterProvider.otherwise("/Menu");
        }]);
    //UI Router 1.0で$stateChangeStartイベントが廃止されたため、$transitionsを使う
    app.run(["$transitions", "userService", ($transitions, userService) => {
            $transitions.onStart({ to: (state) => !!(state?.self).isLoginRequired }, (transition) => {
                //別の画面を返すと、そちらへ遷移する
                return userService.isLoggedIn() ? true : transition.router.stateService.target("login");
            });
        }]);
})(UNITE || (UNITE = {}));
