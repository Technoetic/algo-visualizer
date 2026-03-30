import { AlgorithmCore } from "./AlgorithmCore.js";

export class BinarySearchCore extends AlgorithmCore {
	constructor(array, target) {
		super(array);
		this.target = target;
	}

	generateSteps() {
		const arr = [...this.array].sort((a, b) => a - b);
		const target = this.target;
		this.steps = [];

		let left = 0;
		let right = arr.length - 1;

		// 초기 상태
		this.steps.push({
			array: [...arr],
			target,
			left,
			right,
			mid: Math.floor((left + right) / 2),
			found: false,
			done: false,
			description: `이진탐색 시작. 찾는 값: ${target}. 배열: [${arr.join(", ")}]`,
		});

		while (left <= right) {
			const mid = Math.floor((left + right) / 2);

			this.steps.push({
				array: [...arr],
				target,
				left,
				right,
				mid,
				found: false,
				done: false,
				description: `left=${left}, right=${right}, mid=${mid} → arr[${mid}]=${arr[mid]}`,
			});

			if (arr[mid] === target) {
				this.steps.push({
					array: [...arr],
					target,
					left,
					right,
					mid,
					found: true,
					done: true,
					description: `찾았습니다! arr[${mid}]=${arr[mid]} = ${target}`,
				});
				return this.steps;
			} else if (arr[mid] < target) {
				left = mid + 1;
				this.steps.push({
					array: [...arr],
					target,
					left,
					right,
					mid,
					found: false,
					done: false,
					description: `arr[${mid}]=${arr[mid]} < ${target} → 오른쪽 탐색. left=${left}`,
				});
			} else {
				right = mid - 1;
				this.steps.push({
					array: [...arr],
					target,
					left,
					right,
					mid,
					found: false,
					done: false,
					description: `arr[${mid}]=${arr[mid]} > ${target} → 왼쪽 탐색. right=${right}`,
				});
			}
		}

		// 탐색 실패
		this.steps.push({
			array: [...arr],
			target,
			left,
			right,
			mid: -1,
			found: false,
			done: true,
			description: `탐색 실패: ${target}은 배열에 없습니다.`,
		});

		return this.steps;
	}
}
