/**
 * 알고리즘 추상 기반 클래스
 * 모든 알고리즘 Core는 이 클래스를 상속한다.
 */
export class AlgorithmCore {
	constructor(array) {
		this.array = [...array];
		this.steps = [];
	}

	// 하위 클래스에서 반드시 구현
	generateSteps() {
		throw new Error("generateSteps() must be implemented");
	}

	getSteps() {
		if (this.steps.length === 0) {
			this.generateSteps();
		}
		return this.steps;
	}
}
