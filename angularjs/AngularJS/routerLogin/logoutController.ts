namespace login {

	export interface ILogoutScope extends ng.IScope {
	}

	export class LogoutController {
		constructor(private $scope: ILogoutScope) {
		}
	}
}



