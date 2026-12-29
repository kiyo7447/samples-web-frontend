"use strict";
//ジェネリクスの基本。型を引数として受け取り、中身の型を保ったまま扱う
var genericSimple;
(function (genericSimple) {
    //型引数Tは、呼び出し時の引数から推論される
    function first(items) {
        return items[0];
    }
    genericSimple.first = first;
    var Stack = /** @class */ (function () {
        function Stack() {
            this.items = [];
        }
        Stack.prototype.push = function (item) {
            this.items.push(item);
        };
        Stack.prototype.pop = function () {
            return this.items.pop();
        };
        return Stack;
    }());
    genericSimple.Stack = Stack;
})(genericSimple || (genericSimple = {}));
(function () {
    var result = document.getElementById("result");
    var stack = new genericSimple.Stack();
    stack.push(1);
    stack.push(2);
    //stack.push("3");	//Stack<number>なので、コンパイルエラーになる
    result.textContent += "first: " + genericSimple.first(["a", "b"]).toUpperCase() + "\n";
    result.textContent += "pop: " + stack.pop().toFixed(1) + "\n";
})();
