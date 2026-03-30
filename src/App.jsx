import { useEffect } from "react";
import {
	AlgorithmProvider,
	useAlgorithm,
} from "./context/AlgorithmContext.jsx";
import { VisualizationCanvas } from "./components/VisualizationCanvas.jsx";
import { ControlBar } from "./components/ControlBar.jsx";
import { DescriptionPanel } from "./components/DescriptionPanel.jsx";
import { InputPanel } from "./components/InputPanel.jsx";
import "./styles/bubble.css";
import "./styles/binary.css";

function AlgorithmSection() {
	const { mode, initBubbleSort, bubbleDone, setBubbleDone, steps, transitionToBinarySearch } = useAlgorithm();

	useEffect(() => {
		initBubbleSort();
	}, [initBubbleSort]);

	// 버블정렬 완료 시 이진탐색으로 전환
	useEffect(() => {
		if (!bubbleDone) return;
		setBubbleDone(false);
		const lastStep = steps[steps.length - 1];
		const sorted = lastStep?.array ?? [];
		transitionToBinarySearch(sorted);
	}, [bubbleDone, setBubbleDone, steps, transitionToBinarySearch]);

	const title = mode === "bubble"
		? <>버블정렬 <span className="title-en">Bubble Sort</span></>
		: <>이진탐색 <span className="title-en">Binary Search</span></>;

	const desc = mode === "bubble"
		? "인접한 두 수를 비교해 큰 수를 오른쪽으로 밀며 정렬합니다."
		: "정렬된 배열에서 중간값과 비교해 탐색 범위를 절반씩 줄입니다.";

	return (
		<section className={`algo-section ${mode === "bubble" ? "bubble-section" : "binary-section"}`}>
			<div className="section-header-row">
				<div className="section-title-block">
					<h2 className="section-title">{title}</h2>
					<p className="section-desc">{desc}</p>
				</div>
				<InputPanel />
			</div>
			<VisualizationCanvas />
			<ControlBar />
			<DescriptionPanel />
		</section>
	);
}

export default function App() {
	return (
		<div className="app-root">
			<header className="app-header">
				<h1 className="app-title">알고리즘 비주얼라이저</h1>
				<p className="app-subtitle">초보자를 위한 단계별 알고리즘 체험</p>
			</header>

			<main className="main-content">
				<AlgorithmProvider>
					<AlgorithmSection />
				</AlgorithmProvider>
			</main>
		</div>
	);
}
