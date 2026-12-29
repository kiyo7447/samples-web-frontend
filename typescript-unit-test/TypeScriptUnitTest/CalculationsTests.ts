/// <reference path="Scripts/tsUnit/tsUnit.ts" />
/// <reference path="Calculations.ts" />

//tsUnitは、このnamespaceがexportしたクラスのメソッドをテストとして実行する
namespace CalculationsTest {
	export class SimpleMathTests extends tsUnit.TestClass {

		private target = new Calculations.SimpleMath();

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

		//失敗の表示を確認するには、次のコメントを外してコンパイルする
		//addFailureSample() {
		//	this.areIdentical(4, this.target.add(1, 2));
		//}
	}
}
