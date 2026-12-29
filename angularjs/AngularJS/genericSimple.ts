//ジェネリクスの基本。型を引数として受け取り、中身の型を保ったまま扱う
namespace genericSimple {
	//型引数Tは、呼び出し時の引数から推論される
	export function first<T>(items: T[]): T {
		return items[0];
	}

	export class Stack<T> {
		private items: T[] = [];

		push(item: T): void {
			this.items.push(item);
		}

		//空のときはundefinedを返す
		pop(): T | undefined {
			return this.items.pop();
		}
	}
}

(() => {
	const result = document.getElementById("result")!;
	const stack = new genericSimple.Stack<number>();
	stack.push(1);
	stack.push(2);
	//stack.push("3");	//Stack<number>なので、コンパイルエラーになる

	result.textContent += "first: " + genericSimple.first(["a", "b"]).toUpperCase() + "\n";
	result.textContent += "pop: " + stack.pop()?.toFixed(1) + "\n";
})();
