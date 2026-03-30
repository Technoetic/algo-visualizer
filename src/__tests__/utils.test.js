import { describe, it, expect } from "vitest";
import { COLORS, ANIMATION, CANVAS } from "../utils/constants.js";
import {
	generateRandomArray,
	generateSortedArray,
} from "../utils/arrayGenerators.js";

// ─── constants.js ───────────────────────────────────────────────
describe("COLORS", () => {
	it("필수 색상 키가 모두 존재한다", () => {
		const keys = [
			"DEFAULT",
			"COMPARING",
			"SWAPPING",
			"SORTED",
			"FOUND",
			"OUT_OF_RANGE",
			"LEFT_POINTER",
			"RIGHT_POINTER",
			"MID_POINTER",
		];
		for (const k of keys) expect(COLORS).toHaveProperty(k);
	});

	it("색상 값은 hex 형식이다", () => {
		Object.values(COLORS).forEach((v) => {
			expect(v).toMatch(/^#[0-9A-Fa-f]{6}$/);
		});
	});
});

describe("ANIMATION", () => {
	it("MIN_SPEED < DEFAULT_SPEED <= MAX_SPEED", () => {
		expect(ANIMATION.MIN_SPEED).toBeLessThan(ANIMATION.DEFAULT_SPEED);
		expect(ANIMATION.DEFAULT_SPEED).toBeLessThanOrEqual(ANIMATION.MAX_SPEED);
	});

	it("MIN_ARRAY_SIZE < DEFAULT_ARRAY_SIZE <= MAX_ARRAY_SIZE", () => {
		expect(ANIMATION.MIN_ARRAY_SIZE).toBeLessThan(ANIMATION.DEFAULT_ARRAY_SIZE);
		expect(ANIMATION.DEFAULT_ARRAY_SIZE).toBeLessThanOrEqual(
			ANIMATION.MAX_ARRAY_SIZE,
		);
	});
});

describe("CANVAS", () => {
	it("BAR_PADDING, BAR_RADIUS, FONT_SIZE, FONT_FAMILY가 정의된다", () => {
		expect(CANVAS.BAR_PADDING).toBeTypeOf("number");
		expect(CANVAS.BAR_RADIUS).toBeTypeOf("number");
		expect(CANVAS.FONT_SIZE).toBeTypeOf("number");
		expect(CANVAS.FONT_FAMILY).toBeTypeOf("string");
	});
});

// ─── arrayGenerators.js ─────────────────────────────────────────
describe("generateRandomArray", () => {
	it("지정한 크기의 배열을 반환한다", () => {
		expect(generateRandomArray(8)).toHaveLength(8);
		expect(generateRandomArray(4)).toHaveLength(4);
		expect(generateRandomArray(16)).toHaveLength(16);
	});

	it("모든 값이 min~max 범위 내에 있다", () => {
		const arr = generateRandomArray(10, 1, 99);
		arr.forEach((v) => {
			expect(v).toBeGreaterThanOrEqual(1);
			expect(v).toBeLessThanOrEqual(99);
		});
	});

	it("중복 값이 없다", () => {
		const arr = generateRandomArray(16, 1, 99);
		expect(new Set(arr).size).toBe(arr.length);
	});

	it("정수만 포함한다", () => {
		const arr = generateRandomArray(8);
		for (const v of arr) expect(Number.isInteger(v)).toBe(true);
	});
});

describe("generateSortedArray", () => {
	it("오름차순으로 정렬된 배열을 반환한다", () => {
		const arr = generateSortedArray(8);
		for (let i = 0; i < arr.length - 1; i++) {
			expect(arr[i]).toBeLessThanOrEqual(arr[i + 1]);
		}
	});

	it("지정한 크기의 배열을 반환한다", () => {
		expect(generateSortedArray(6)).toHaveLength(6);
	});

	it("중복 값이 없다", () => {
		const arr = generateSortedArray(10);
		expect(new Set(arr).size).toBe(arr.length);
	});
});
