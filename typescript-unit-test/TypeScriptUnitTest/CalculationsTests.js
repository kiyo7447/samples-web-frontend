"use strict";
//tsUnitは、このnamespaceがexportしたクラスのメソッドをテストとして実行する
var CalculationsTest;
(function (CalculationsTest) {
    class SimpleMathTests extends tsUnit.TestClass {
        target = new Calculations.SimpleMath();
        addReturnsSum() {
            this.areIdentical(3, this.target.add(1, 2));
        }
        addAcceptsNegativeNumber() {
            this.areIdentical(-1, this.target.add(1, -2));
        }
        divideReturnsQuotient() {
            this.areIdentical(2.5, this.target.divide(5, 2));
        }
        divideByZeroThrows() {
            this.throws(() => { this.target.divide(1, 0); });
        }
    }
    CalculationsTest.SimpleMathTests = SimpleMathTests;
})(CalculationsTest || (CalculationsTest = {}));
