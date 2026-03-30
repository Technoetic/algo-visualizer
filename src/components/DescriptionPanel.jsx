import { useAlgorithm } from "../context/AlgorithmContext.jsx";

export function DescriptionPanel() {
	const { currentState, mode } = useAlgorithm();
	const desc =
		currentState?.description ??
		(mode === "bubble"
			? "배열을 섞고 ▶ 버튼을 눌러 시작하세요."
			: "숫자를 입력하고 ▶ 버튼을 눌러 탐색하세요.");

	return (
		<div className="description-panel">
			<p className="description-text">{desc}</p>
		</div>
	);
}
