/// <reference path="../router.ts" />
/// <reference path="../_all.ts" />

namespace login {

	export interface ILoginScope extends ng.IScope {

		login(): void;
	}

	export class LoginController {
		constructor(private $scope: ILoginScope, $state:ng.ui.IStateService, userService) {

			$scope.login = () => {
				if (userService.login()) {
					$state.go("/home");
				} else {

				}
			}

		}
	}
}



