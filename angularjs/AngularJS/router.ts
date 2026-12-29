namespace UNITE {

	type StateProvider = import("@uirouter/angularjs").StateProvider;
	type UrlRouterProvider = import("@uirouter/angularjs").UrlRouterProvider;
	type StateDeclaration = import("@uirouter/angularjs").Ng1StateDeclaration;
	type TransitionService = import("@uirouter/angularjs").TransitionService;

	//ngRouteではなく、UI Routerを使う
	const app = angular.module("AMail", ["ngLocale", "ui.router"]);

	//ログインが必要な画面を示す独自の項目を、stateの定義に追加する
	interface ILoginState extends StateDeclaration {
		isLoginRequired?: boolean;
	}

	//認証を実際に行う場合は、サーバーへ問い合わせるため非同期になる
	export class UserService {
		private _isLogin = false;

		isLoggedIn(): boolean {
			return this._isLogin;
		}

		login(): boolean {
			this._isLogin = true;
			return this._isLogin;
		}

		logout(): void {
			this._isLogin = false;
		}
	}

	app.service("userService", UserService);

	//URLとテンプレート、コントローラーの対応を指定する。
	//AngularJS 1.6以降は、リンクの先頭が「#!/」になる（1.5以前は「#/」）
	app.config(["$stateProvider", "$urlRouterProvider", ($stateProvider: StateProvider, $urlRouterProvider: UrlRouterProvider) => {
		const states: ILoginState[] = [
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
					transition.injector().get<UserService>("userService").logout();
					return "login";
				}
			}
		];
		states.forEach((state) => $stateProvider.state(state));

		//どのURLにも一致しないときに表示する画面
		$urlRouterProvider.otherwise("/Menu");
	}]);

	//UI Router 1.0で$stateChangeStartイベントが廃止されたため、$transitionsを使う
	app.run(["$transitions", "userService", ($transitions: TransitionService, userService: UserService) => {
		$transitions.onStart({ to: (state) => !!(state?.self as ILoginState).isLoginRequired }, (transition) => {
			//別の画面を返すと、そちらへ遷移する
			return userService.isLoggedIn() ? true : transition.router.stateService.target("login");
		});
	}]);
}
