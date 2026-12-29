"use strict";
var Input;
(function (Input) {
    class InputController {
        $scope;
        constructor($scope) {
            this.$scope = $scope;
            $scope.text = "ok";
        }
    }
    Input.InputController = InputController;
})(Input || (Input = {}));
