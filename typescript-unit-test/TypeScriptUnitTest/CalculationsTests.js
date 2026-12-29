"use strict";
/// <reference path="Scripts/tsUnit/tsUnit.ts" />
/// <reference path="Calculations.ts" />
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
//tsUnitは、このnamespaceがexportしたクラスのメソッドをテストとして実行する
var CalculationsTest;
(function (CalculationsTest) {
    var SimpleMathTests = /** @class */ (function (_super) {
        __extends(SimpleMathTests, _super);
        function SimpleMathTests() {
            var _this = _super !== null && _super.apply(this, arguments) || this;
            _this.target = new Calculations.SimpleMath();
            return _this;
            //失敗の表示を確認するには、次のコメントを外してコンパイルする
            //addFailureSample() {
            //	this.areIdentical(4, this.target.add(1, 2));
            //}
        }
        SimpleMathTests.prototype.addReturnsSum = function () {
            this.areIdentical(3, this.target.add(1, 2));
        };
        SimpleMathTests.prototype.addAcceptsNegativeNumber = function () {
            this.areIdentical(-1, this.target.add(1, -2));
        };
        SimpleMathTests.prototype.divideReturnsQuotient = function () {
            this.areIdentical(2.5, this.target.divide(5, 2));
        };
        SimpleMathTests.prototype.divideByZeroThrows = function () {
            var _this = this;
            this.throws(function () { _this.target.divide(1, 0); });
        };
        return SimpleMathTests;
    }(tsUnit.TestClass));
    CalculationsTest.SimpleMathTests = SimpleMathTests;
})(CalculationsTest || (CalculationsTest = {}));
