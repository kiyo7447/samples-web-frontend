namespace login {

	export interface ILoginScope extends ng.IScope {

		login(): void;
	}

	export class LoginController {
		constructor(private $scope: ILoginScope, $state: import("@uirouter/angularjs").StateService, userService: UNITE.UserService) {

			$scope.login = () => {
				if (userService.login()) {
					$state.go("home");
				}
			}

		}
	}
}
