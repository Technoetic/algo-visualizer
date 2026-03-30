import { createContext, useContext, useState, useCallback, useMemo } from "react";
import { BubbleSortCore } from "../core/BubbleSortCore.js";
import { BinarySearchCore } from "../core/BinarySearchCore.js";
import { generateRandomArray } from "../utils/arrayGenerators.js";
import { ANIMATION } from "../utils/constants.js";

const AlgorithmContext = createContext(null);

export function AlgorithmProvider({ children }) {
	const [mode, setMode] = useState("bubble"); // 'bubble' | 'binary'
	const [arraySize, setArraySize] = useState(ANIMATION.DEFAULT_ARRAY_SIZE);
	const [speed, setSpeed] = useState(ANIMATION.DEFAULT_SPEED);
	const [steps, setSteps] = useState([]);
	const [currentStep, setCurrentStep] = useState(0);
	const [isPlaying, setIsPlaying] = useState(false);
	const [searchTarget, setSearchTarget] = useState(null);
	// 버블정렬 완료 후 이진탐색에 사용할 정렬된 배열
	const [sortedArray, setSortedArray] = useState(null);
	const [bubbleDone, setBubbleDone] = useState(false);

	const initBubbleSort = useCallback(
		(size = arraySize) => {
			const arr = generateRandomArray(size);
			const core = new BubbleSortCore(arr);
			const newSteps = core.generateSteps();
			setSteps(newSteps);
			setCurrentStep(0);
			setIsPlaying(false);
			setMode("bubble");
			setSortedArray(null);
			setSearchTarget(null);
			setBubbleDone(false);
		},
		[arraySize],
	);

	// 버블정렬 완료 시 호출 — 정렬된 배열로 이진탐색 시작
	const transitionToBinarySearch = useCallback(
		(sorted, target = null) => {
			const t = target !== null ? target : sorted[Math.floor(Math.random() * sorted.length)];
			const core = new BinarySearchCore(sorted, t);
			const newSteps = core.generateSteps();
			setSteps(newSteps);
			setCurrentStep(0);
			setIsPlaying(false);
			setSearchTarget(t);
			setSortedArray(sorted);
			setMode("binary");
		},
		[],
	);

	const initBinarySearch = useCallback(
		(size = arraySize, target = null) => {
			const arr = generateRandomArray(size);
			arr.sort((a, b) => a - b);
			const t =
				target !== null ? target : arr[Math.floor(Math.random() * arr.length)];
			const core = new BinarySearchCore(arr, t);
			const newSteps = core.generateSteps();
			setSteps(newSteps);
			setCurrentStep(0);
			setIsPlaying(false);
			setSearchTarget(t);
			setSortedArray(arr);
			setMode("binary");
		},
		[arraySize],
	);

	const value = useMemo(
		() => ({
			mode,
			setMode,
			arraySize,
			setArraySize,
			speed,
			setSpeed,
			steps,
			currentStep,
			setCurrentStep,
			isPlaying,
			setIsPlaying,
			searchTarget,
			setSearchTarget,
			sortedArray,
			bubbleDone,
			setBubbleDone,
			initBubbleSort,
			initBinarySearch,
			transitionToBinarySearch,
			currentState: steps[currentStep] || null,
			totalSteps: steps.length,
		}),
		[
			mode,
			arraySize,
			speed,
			steps,
			currentStep,
			isPlaying,
			searchTarget,
			sortedArray,
			bubbleDone,
			setBubbleDone,
			initBubbleSort,
			initBinarySearch,
			transitionToBinarySearch,
		],
	);

	return (
		<AlgorithmContext.Provider value={value}>
			{children}
		</AlgorithmContext.Provider>
	);
}

export function useAlgorithm() {
	const ctx = useContext(AlgorithmContext);
	if (!ctx)
		throw new Error("useAlgorithm must be used within AlgorithmProvider");
	return ctx;
}
