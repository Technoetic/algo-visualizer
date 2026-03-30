import { useEffect, useRef } from "react";
import { useAlgorithm } from "../context/AlgorithmContext.jsx";
import { BubbleSortVisualizer } from "../visualizer/BubbleSortVisualizer.js";
import { BinarySearchBarVisualizer } from "../visualizer/BinarySearchBarVisualizer.js";

export function VisualizationCanvas() {
	const canvasRef = useRef(null);
	const visualizerRef = useRef(null);
	const { mode, currentState } = useAlgorithm();

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		if (mode === "bubble") {
			visualizerRef.current = new BubbleSortVisualizer(canvas);
		} else {
			visualizerRef.current = new BinarySearchBarVisualizer(canvas);
		}
	}, [mode]);

	useEffect(() => {
		if (visualizerRef.current && currentState) {
			visualizerRef.current.render(currentState);
		}
	}, [currentState]);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const observer = new ResizeObserver(() => {
			canvas.width = canvas.offsetWidth;
			canvas.height = canvas.offsetHeight;
			if (visualizerRef.current && currentState) {
				visualizerRef.current.render(currentState);
			}
		});
		observer.observe(canvas);
		return () => observer.disconnect();
	}, [currentState]);

	return (
		<canvas
			ref={canvasRef}
			className="viz-canvas"
			aria-label={mode === "bubble" ? "버블정렬 시각화" : "이진탐색 시각화"}
		/>
	);
}
