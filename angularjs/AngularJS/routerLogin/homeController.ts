namespace login {

	export interface IHomeScope extends ng.IScope {
		logout():void ;
	}

	export class HomeController {
		constructor(private $scope: IHomeScope, $state: ng.ui.IStateService, userService) {

			$scope.logout = () => {
				userService.logout();
				$state.go("/login");
				
			}
		}
	}
}



