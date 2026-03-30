import { Visualizer } from "./Visualizer.js";
import { ColorFeedbackSystem } from "../animation/ColorFeedbackSystem.js";
import { CANVAS, COLORS } from "../utils/constants.js";

export class BinarySearchVisualizer extends Visualizer {
	constructor(canvas) {
		super(canvas);
		this.colorSystem = new ColorFeedbackSystem();
	}

	render(state) {
		if (!state?.array) return;
		this.clear();

		const { array } = state;
		const n = array.length;
		const width = this.canvas.width;
		const height = this.canvas.height;

		// P1: 셀 크기를 캔버스 크기에 맞게 동적 계산
		// 캔버스 너비/높이의 70~80%를 채우도록, 최소 40px 최대 100px
		const cellSizeByWidth = (width * 0.8) / n;
		const cellSizeByHeight = height * 0.55;
		const cellSize = Math.min(
			Math.max(cellSizeByWidth, 40),
			Math.min(cellSizeByHeight, 100),
		);

		const totalWidth = cellSize * n;
		const startX = (width - totalWidth) / 2;

		// 포인터 라벨 공간(위 36px) + 인덱스 공간(아래 20px)을 제외하고 수직 중앙 배치
		const pointerSpace = 36;
		const indexSpace = 20;
		const usableHeight = height - pointerSpace - indexSpace;
		const cellY = pointerSpace + (usableHeight - cellSize) / 2;

		// P1: L~R 범위 반투명 오버레이 (셀 그리기 전 배경으로 먼저 그림)
		const left = state.left;
		const right = state.right;
		if (left !== undefined && right !== undefined && left >= 0 && right < n) {
			const rangeX = startX + left * cellSize;
			const rangeWidth = (right - left + 1) * cellSize;
			this.ctx.fillStyle = "rgba(74, 144, 217, 0.12)";
			this.ctx.beginPath();
			this.ctx.roundRect(rangeX, cellY - 4, rangeWidth, cellSize + 8, 8);
			this.ctx.fill();
		}

		// 동적 폰트 크기 (셀 크기에 비례, 최소 12px 최대 22px)
		const fontSize = Math.min(Math.max(Math.floor(cellSize * 0.32), 12), 22);
		const indexFontSize = Math.min(
			Math.max(Math.floor(cellSize * 0.18), 10),
			13,
		);

		this.ctx.textAlign = "center";
		array.forEach((val, i) => {
			const x = startX + i * cellSize;
			const color = this.colorSystem.getBinarySearchColor(i, state);

			// P1: 범위 밖 셀은 opacity 0.35로 어둡게
			const isOutOfRange = color === COLORS.OUT_OF_RANGE;
			this.ctx.globalAlpha = isOutOfRange ? 0.35 : 1.0;

			// 셀 배경
			this.ctx.fillStyle = color;
			this.ctx.beginPath();
			this.ctx.roundRect(x + 2, cellY, cellSize - 4, cellSize, 6);
			this.ctx.fill();

			// 값 텍스트
			this.ctx.fillStyle = isOutOfRange ? "#999" : "#fff";
			this.ctx.font = `bold ${fontSize}px ${CANVAS.FONT_FAMILY}`;
			this.ctx.fillText(
				val,
				x + cellSize / 2,
				cellY + cellSize / 2 + fontSize * 0.35,
			);

			this.ctx.globalAlpha = 1.0;

			// 인덱스 (범위 밖도 연하게)
			this.ctx.fillStyle = isOutOfRange ? "#555" : "#999";
			this.ctx.font = `${indexFontSize}px ${CANVAS.FONT_FAMILY}`;
			this.ctx.fillText(i, x + cellSize / 2, cellY + cellSize + 16);
		});

		// 포인터 표시
		this._drawPointers(state, startX, cellSize, cellY);
	}

	_drawPointers(state, startX, cellSize, cellY) {
		const pointers = [
			{ idx: state.left, label: "L", color: COLORS.LEFT_POINTER },
			{ idx: state.right, label: "R", color: COLORS.RIGHT_POINTER },
			{ idx: state.mid, label: "M", color: COLORS.MID_POINTER },
		];

		const pointerFontSize = Math.min(
			Math.max(Math.floor(cellSize * 0.2), 11),
			14,
		);

		pointers.forEach(({ idx, label, color }) => {
			if (idx === undefined || idx < 0 || idx >= state.array.length) return;
			const x = startX + idx * cellSize + cellSize / 2;
			// P2: 포인터 라벨과 셀 사이 충분한 간격 (16px 이상)
			this.ctx.fillStyle = color;
			this.ctx.font = `bold ${pointerFontSize}px ${CANVAS.FONT_FAMILY}`;
			this.ctx.textAlign = "center";
			this.ctx.fillText(label, x, cellY - 16);
		});
	}
}
