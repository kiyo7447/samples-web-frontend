"use strict";
var Calculations;
(function (Calculations) {
    class SimpleMath {
        add(i, j) {
            return i + j;
        }
        divide(i, j) {
            if (j === 0) {
                throw new Error("0では割れません。");
            }
            return i / j;
        }
    }
    Calculations.SimpleMath = SimpleMath;
})(Calculations || (Calculations = {}));
