import { describe, it, expect } from "vitest";
import { ColorFeedbackSystem } from "../animation/ColorFeedbackSystem.js";
import { COLORS } from "../utils/constants.js";

const cfs = new ColorFeedbackSystem();

// ─── getBubbleSortColor ──────────────────────────────────────────
describe("ColorFeedbackSystem.getBubbleSortColor", () => {
	const base = { comparing: null, swapped: false, sorted: [], done: false };

	it("done=true이면 SORTED 색상을 반환한다", () => {
		expect(cfs.getBubbleSortColor(0, { ...base, done: true })).toBe(
			COLORS.SORTED,
		);
	});

	it("sorted 배열에 포함된 인덱스는 SORTED 색상이다", () => {
		expect(cfs.getBubbleSortColor(3, { ...base, sorted: [3, 4] })).toBe(
			COLORS.SORTED,
		);
	});

	it("comparing 인덱스이고 swapped=false이면 COMPARING 색상이다", () => {
		expect(cfs.getBubbleSortColor(1, { ...base, comparing: [1, 2] })).toBe(
			COLORS.COMPARING,
		);
	});

	it("comparing 인덱스이고 swapped=true이면 SWAPPING 색상이다", () => {
		expect(
			cfs.getBubbleSortColor(2, { ...base, comparing: [1, 2], swapped: true }),
		).toBe(COLORS.SWAPPING);
	});

	it("그 외 인덱스는 DEFAULT 색상이다", () => {
		expect(cfs.getBubbleSortColor(5, { ...base, comparing: [1, 2] })).toBe(
			COLORS.DEFAULT,
		);
	});
});

// ─── getBinarySearchColor ────────────────────────────────────────
describe("ColorFeedbackSystem.getBinarySearchColor", () => {
	const base = { left: 0, right: 7, mid: 3, found: false, done: false };

	it("found=true이고 index===mid이면 FOUND 색상이다", () => {
		expect(
			cfs.getBinarySearchColor(3, { ...base, found: true, done: true }),
		).toBe(COLORS.FOUND);
	});

	it("done=true이고 found=false이면 OUT_OF_RANGE 색상이다", () => {
		expect(cfs.getBinarySearchColor(0, { ...base, done: true })).toBe(
			COLORS.OUT_OF_RANGE,
		);
	});

	it("index===mid이면 MID_POINTER 색상이다", () => {
		expect(cfs.getBinarySearchColor(3, base)).toBe(COLORS.MID_POINTER);
	});

	it("index===left이면 LEFT_POINTER 색상이다", () => {
		expect(cfs.getBinarySearchColor(0, base)).toBe(COLORS.LEFT_POINTER);
	});

	it("index===right이면 RIGHT_POINTER 색상이다", () => {
		expect(cfs.getBinarySearchColor(7, base)).toBe(COLORS.RIGHT_POINTER);
	});

	it("left보다 작은 인덱스는 OUT_OF_RANGE이다", () => {
		const s = { ...base, left: 4, mid: 5, right: 7 };
		expect(cfs.getBinarySearchColor(1, s)).toBe(COLORS.OUT_OF_RANGE);
	});

	it("right보다 큰 인덱스는 OUT_OF_RANGE이다", () => {
		const s = { ...base, left: 0, mid: 2, right: 4 };
		expect(cfs.getBinarySearchColor(6, s)).toBe(COLORS.OUT_OF_RANGE);
	});

	it("활성 범위 내 mid/left/right가 아닌 인덱스는 DEFAULT이다", () => {
		expect(cfs.getBinarySearchColor(2, base)).toBe(COLORS.DEFAULT);
	});
});
