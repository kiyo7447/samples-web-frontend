"use strict";
var Calculations;
(function (Calculations) {
    var SimpleMath = /** @class */ (function () {
        function SimpleMath() {
        }
        SimpleMath.prototype.add = function (i, j) {
            return i + j;
        };
        SimpleMath.prototype.divide = function (i, j) {
            if (j === 0) {
                throw new Error("0では割れません。");
            }
            return i / j;
        };
        return SimpleMath;
    }());
    Calculations.SimpleMath = SimpleMath;
})(Calculations || (Calculations = {}));
