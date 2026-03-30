import { useAlgorithm } from "../context/AlgorithmContext.jsx";
import { useAnimationController } from "../hooks/useAnimationController.js";
import { ANIMATION } from "../utils/constants.js";

export function ControlBar() {
	const { speed, setSpeed, currentStep, totalSteps, isPlaying, steps } =
		useAlgorithm();
	const { play, pause, stepForward, stepBack } = useAnimationController();
	const isDone = steps.length > 0 && currentStep >= steps.length - 1;

	return (
		<div className="control-bar">
			<div className="control-buttons">
				<button
					type="button"
					onClick={stepBack}
					disabled={currentStep === 0}
					title="이전 단계"
				>
					◀
				</button>
				<button
					type="button"
					onClick={isPlaying ? pause : play}
					disabled={isDone}
					className={`play-btn${isPlaying ? " paused" : ""}`}
					title={isPlaying ? "일시정지" : "재생"}
				>
					{isPlaying ? "⏸" : "▶"}
				</button>
				<button type="button" onClick={stepForward} disabled={isDone} title="다음 단계">
					▶▌
				</button>
			</div>
			<div className="step-info">
				{totalSteps > 0 ? `${currentStep + 1} / ${totalSteps}` : "—"}
			</div>
			<div className="speed-control">
				<label htmlFor="speed-slider" className="speed-label">
					속도
					<input
						id="speed-slider"
						type="range"
						min={ANIMATION.MIN_SPEED}
						max={ANIMATION.MAX_SPEED}
						value={speed}
						onChange={(e) => setSpeed(Number(e.target.value))}
						className="speed-slider"
						aria-label="애니메이션 속도"
						aria-valuemin={ANIMATION.MIN_SPEED}
						aria-valuemax={ANIMATION.MAX_SPEED}
						aria-valuenow={speed}
						aria-valuetext={`${(0.5 + (speed - 1) * (1.5 / 9)).toFixed(1).replace(/\.0$/, "")}x`}
					/>
					{/* P2: speed 값을 배속으로 변환하여 표시 (1→0.5x, 5→1x, 10→2x) */}
					<span className="speed-value">
						{`${(0.5 + (speed - 1) * (1.5 / 9)).toFixed(1).replace(/\.0$/, "")}x`}
					</span>
				</label>
			</div>
		</div>
	);
}
