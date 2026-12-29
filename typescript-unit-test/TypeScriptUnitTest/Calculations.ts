namespace Calculations {
	export class SimpleMath {
		add(i: number, j: number): number {
			return i + j;
		}

		divide(i: number, j: number): number {
			if (j === 0) {
				throw new Error("0では割れません。");
			}
			return i / j;
		}
	}
}
