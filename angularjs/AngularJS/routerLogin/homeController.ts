namespace login {

	export interface IHomeScope extends ng.IScope {
		logout():void ;
	}

	export class HomeController {
		constructor(private $scope: IHomeScope, $state: import("@uirouter/angularjs").StateService) {

			$scope.logout = () => {
				//ログアウトの処理は、router.tsのlogoutで行う
				$state.go("logout");
			}
		}
	}
}
