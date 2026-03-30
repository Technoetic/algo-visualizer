import { useState } from "react";
import { useAlgorithm } from "../context/AlgorithmContext.jsx";
import { ANIMATION } from "../utils/constants.js";

export function InputPanel() {
	const {
		mode,
		arraySize,
		setArraySize,
		initBubbleSort,
		initBinarySearch,
		searchTarget,
	} = useAlgorithm();
	const [targetInput, setTargetInput] = useState("");

	const handleReset = () => {
		if (mode === "bubble") {
			initBubbleSort(arraySize);
		} else {
			const t = targetInput !== "" ? Number(targetInput) : null;
			initBinarySearch(arraySize, t);
		}
	};

	return (
		<div className="input-panel">
			<label className="size-label">
				배열 크기
				<input
					type="range"
					min={ANIMATION.MIN_ARRAY_SIZE}
					max={ANIMATION.MAX_ARRAY_SIZE}
					value={arraySize}
					onChange={(e) => setArraySize(Number(e.target.value))}
				/>
				<span>{arraySize}</span>
			</label>

			{mode === "binary" && searchTarget !== null && (
				<span className="target-hint">찾는 값: <strong>{searchTarget}</strong></span>
			)}

			<button type="button" onClick={handleReset} className="reset-btn">
				🔀 새 배열
			</button>
		</div>
	);
}
