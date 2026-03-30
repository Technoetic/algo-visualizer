import { describe, it, expect } from "vitest";
import { AlgorithmCore } from "../core/AlgorithmCore.js";
import { BubbleSortCore } from "../core/BubbleSortCore.js";
import { BinarySearchCore } from "../core/BinarySearchCore.js";

// ─── AlgorithmCore ───────────────────────────────────────────────
describe("AlgorithmCore", () => {
	it("배열을 복사하여 저장한다 (원본 불변)", () => {
		const original = [3, 1, 2];
		const core = new AlgorithmCore(original);
		core.array[0] = 999;
		expect(original[0]).toBe(3);
	});

	it("generateSteps()를 구현하지 않으면 에러를 던진다", () => {
		const core = new AlgorithmCore([1, 2, 3]);
		expect(() => core.generateSteps()).toThrow(
			"generateSteps() must be implemented",
		);
	});

	it("getSteps()는 generateSteps()를 자동 호출한다", () => {
		class TestCore extends AlgorithmCore {
			generateSteps() {
				this.steps = [{ done: true }];
				return this.steps;
			}
		}
		const core = new TestCore([1, 2]);
		const steps = core.getSteps();
		expect(steps).toHaveLength(1);
		expect(steps[0].done).toBe(true);
	});
});

// ─── BubbleSortCore ─────────────────────────────────────────────
describe("BubbleSortCore", () => {
	const makeCore = (arr) => new BubbleSortCore(arr);

	it("첫 번째 스텝은 초기 상태이다", () => {
		const core = makeCore([3, 1, 2]);
		const steps = core.generateSteps();
		expect(steps[0].done).toBe(false);
		expect(steps[0].comparing).toBeNull();
		expect(steps[0].sorted).toHaveLength(0);
	});

	it("마지막 스텝은 done=true이고 전체 정렬 상태이다", () => {
		const core = makeCore([3, 1, 2]);
		const steps = core.generateSteps();
		const last = steps[steps.length - 1];
		expect(last.done).toBe(true);
		expect(last.sorted).toHaveLength(3);
	});

	it("마지막 스텝의 배열은 오름차순으로 정렬되어 있다", () => {
		const core = makeCore([5, 3, 8, 1, 4]);
		const steps = core.generateSteps();
		const sorted = steps[steps.length - 1].array;
		for (let i = 0; i < sorted.length - 1; i++) {
			expect(sorted[i]).toBeLessThanOrEqual(sorted[i + 1]);
		}
	});

	it("comparing 스텝은 [j, j+1] 인덱스 쌍을 포함한다", () => {
		const core = makeCore([2, 1]);
		const steps = core.generateSteps();
		const comparingStep = steps.find((s) => s.comparing !== null);
		expect(comparingStep).toBeDefined();
		expect(comparingStep.comparing).toHaveLength(2);
	});

	it("교환 스텝은 swapped=true이다", () => {
		const core = makeCore([2, 1]);
		const steps = core.generateSteps();
		const swapStep = steps.find((s) => s.swapped === true);
		expect(swapStep).toBeDefined();
	});

	it("이미 정렬된 배열도 처리한다 (스왑 없음)", () => {
		const core = makeCore([1, 2, 3]);
		const steps = core.generateSteps();
		const swapSteps = steps.filter((s) => s.swapped);
		expect(swapSteps).toHaveLength(0);
		expect(steps[steps.length - 1].done).toBe(true);
	});

	it("단일 원소 배열도 처리한다", () => {
		const core = makeCore([42]);
		const steps = core.generateSteps();
		expect(steps[steps.length - 1].done).toBe(true);
	});

	it("description 필드가 문자열이다", () => {
		const core = makeCore([3, 1, 2]);
		const steps = core.generateSteps();
		for (const s of steps) expect(s.description).toBeTypeOf("string");
	});

	it("각 스텝의 array는 독립된 복사본이다", () => {
		const core = makeCore([3, 1, 2]);
		const steps = core.generateSteps();
		expect(steps[0].array).not.toBe(steps[1].array);
	});
});

// ─── BinarySearchCore ───────────────────────────────────────────
describe("BinarySearchCore", () => {
	const sortedArr = [1, 3, 5, 7, 9, 11, 13, 15];

	it("타겟을 찾으면 found=true, done=true 스텝이 존재한다", () => {
		const core = new BinarySearchCore(sortedArr, 7);
		const steps = core.generateSteps();
		const foundStep = steps.find((s) => s.found === true);
		expect(foundStep).toBeDefined();
		expect(foundStep.done).toBe(true);
	});

	it("타겟이 없으면 done=true, found=false로 끝난다", () => {
		const core = new BinarySearchCore(sortedArr, 99);
		const steps = core.generateSteps();
		const last = steps[steps.length - 1];
		expect(last.done).toBe(true);
		expect(last.found).toBe(false);
	});

	it("입력 배열을 자동으로 정렬한다", () => {
		const unsorted = [9, 1, 7, 3, 5];
		const core = new BinarySearchCore(unsorted, 7);
		const steps = core.generateSteps();
		const arr = steps[0].array;
		for (let i = 0; i < arr.length - 1; i++) {
			expect(arr[i]).toBeLessThanOrEqual(arr[i + 1]);
		}
	});

	it("첫 스텝은 초기 상태 (left=0, right=n-1)", () => {
		const core = new BinarySearchCore(sortedArr, 5);
		const steps = core.generateSteps();
		expect(steps[0].left).toBe(0);
		expect(steps[0].right).toBe(sortedArr.length - 1);
	});

	it("각 스텝은 target, left, right, mid 필드를 포함한다", () => {
		const core = new BinarySearchCore(sortedArr, 5);
		const steps = core.generateSteps();
		for (const s of steps) {
			expect(s).toHaveProperty("target");
			expect(s).toHaveProperty("left");
			expect(s).toHaveProperty("right");
			expect(s).toHaveProperty("mid");
		}
	});

	it("mid는 초기 상태에서 left와 right 사이에 있다", () => {
		const core = new BinarySearchCore(sortedArr, 11);
		const steps = core.generateSteps();
		// 첫 스텝(초기 상태)의 mid 검증
		const first = steps[0];
		expect(first.mid).toBeGreaterThanOrEqual(first.left);
		expect(first.mid).toBeLessThanOrEqual(first.right);
	});

	it("타겟이 배열의 첫 번째 원소인 경우 찾는다", () => {
		const core = new BinarySearchCore(sortedArr, 1);
		const steps = core.generateSteps();
		expect(steps.some((s) => s.found)).toBe(true);
	});

	it("타겟이 배열의 마지막 원소인 경우 찾는다", () => {
		const core = new BinarySearchCore(sortedArr, 15);
		const steps = core.generateSteps();
		expect(steps.some((s) => s.found)).toBe(true);
	});

	it("description 필드가 문자열이다", () => {
		const core = new BinarySearchCore(sortedArr, 5);
		const steps = core.generateSteps();
		for (const s of steps) expect(s.description).toBeTypeOf("string");
	});
});
