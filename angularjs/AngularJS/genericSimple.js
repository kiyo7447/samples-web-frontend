"use strict";
//ジェネリクスの基本。型を引数として受け取り、中身の型を保ったまま扱う
var genericSimple;
(function (genericSimple) {
    //型引数Tは、呼び出し時の引数から推論される
    function first(items) {
        return items[0];
    }
    genericSimple.first = first;
    class Stack {
        items = [];
        push(item) {
            this.items.push(item);
        }
        //空のときはundefinedを返す
        pop() {
            return this.items.pop();
        }
    }
    genericSimple.Stack = Stack;
})(genericSimple || (genericSimple = {}));
(() => {
    const result = document.getElementById("result");
    const stack = new genericSimple.Stack();
    stack.push(1);
    stack.push(2);
    //stack.push("3");	//Stack<number>なので、コンパイルエラーになる
    result.textContent += "first: " + genericSimple.first(["a", "b"]).toUpperCase() + "\n";
    result.textContent += "pop: " + stack.pop()?.toFixed(1) + "\n";
})();
