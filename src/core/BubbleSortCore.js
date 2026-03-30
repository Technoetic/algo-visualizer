import { AlgorithmCore } from "./AlgorithmCore.js";

export class BubbleSortCore extends AlgorithmCore {

	generateSteps() {
		const arr = [...this.array];
		const n = arr.length;
		this.steps = [];

		// 초기 상태
		this.steps.push({
			array: [...arr],
			comparing: null,
			swapped: false,
			sorted: [],
			done: false,
			description: `버블정렬 시작. 배열: [${arr.join(", ")}]`,
		});

		const sortedIndices = [];

		for (let i = 0; i < n - 1; i++) {
			for (let j = 0; j < n - 1 - i; j++) {
				// 비교 단계
				this.steps.push({
					array: [...arr],
					comparing: [j, j + 1],
					swapped: false,
					sorted: [...sortedIndices],
					done: false,
					description: `arr[${j}]=${arr[j]} 과 arr[${j + 1}]=${arr[j + 1]} 비교`,
				});

				if (arr[j] > arr[j + 1]) {
					// 교환 단계
					[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
					this.steps.push({
						array: [...arr],
						comparing: [j, j + 1],
						swapped: true,
						sorted: [...sortedIndices],
						done: false,
						description: `arr[${j}]과 arr[${j + 1}] 교환! → [${arr.join(", ")}]`,
					});
				}
			}
			sortedIndices.push(n - 1 - i);
		}
		sortedIndices.push(0);

		// 완료 상태
		this.steps.push({
			array: [...arr],
			comparing: null,
			swapped: false,
			sorted: Array.from({ length: n }, (_, i) => i),
			done: true,
			description: `정렬 완료! 최종 배열: [${arr.join(", ")}]`,
		});

		return this.steps;
	}
}
