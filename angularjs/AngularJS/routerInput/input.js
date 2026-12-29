"use strict";
var Input;
(function (Input) {
    var InputController = /** @class */ (function () {
        function InputController($scope) {
            this.$scope = $scope;
            $scope.text = "ok";
        }
        return InputController;
    }());
    Input.InputController = InputController;
})(Input || (Input = {}));
