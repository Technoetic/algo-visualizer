import { Visualizer } from "./Visualizer.js";
import { ColorFeedbackSystem } from "../animation/ColorFeedbackSystem.js";
import { CANVAS, COLORS } from "../utils/constants.js";

export class BinarySearchBarVisualizer extends Visualizer {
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
		const totalPadding = CANVAS.BAR_PADDING * (n + 1);
		const barWidth = (width - totalPadding) / n;
		const maxVal = Math.max(...array);
		const pointerAreaHeight = 32;
		const usableHeight = height - pointerAreaHeight - 20;

		// 막대 그리기
		array.forEach((val, i) => {
			const x = CANVAS.BAR_PADDING + i * (barWidth + CANVAS.BAR_PADDING);
			const barHeight = (val / maxVal) * usableHeight;
			const y = height - barHeight - 20;
			const color = this.colorSystem.getBinarySearchColor(i, state);

			this.ctx.fillStyle = color;
			this.roundRect(x, y, barWidth, barHeight, CANVAS.BAR_RADIUS);

			// 값 라벨 — 막대 안 상단에 표시
			this.ctx.fillStyle = "#e2e8f0";
			this.ctx.font = `bold ${Math.min(CANVAS.FONT_SIZE, barWidth - 2)}px ${CANVAS.FONT_FAMILY}`;
			this.ctx.textAlign = "center";
			this.ctx.fillText(val, x + barWidth / 2, y + 16);
		});

		// L/M/R 포인터 레이블 — 막대 위에 덮어 그리기
		if (!state.done) {
			this.ctx.font = `bold 13px ${CANVAS.FONT_FAMILY}`;
			this.ctx.textAlign = "center";

			array.forEach((val, i) => {
				const x = CANVAS.BAR_PADDING + i * (barWidth + CANVAS.BAR_PADDING);
				const cx = x + barWidth / 2;
				let label = null;
				let color = "#e2e8f0";

				if (i === state.left && i === state.mid) {
					label = "L/M"; color = COLORS.MID_POINTER;
				} else if (i === state.left) {
					label = "L";
				} else if (i === state.mid) {
					label = "M"; color = COLORS.MID_POINTER;
				} else if (i === state.right) {
					label = "R";
				}

				if (label) {
					// 텍스트 배경
					const tw = this.ctx.measureText(label).width + 6;
					this.ctx.fillStyle = "rgba(15,23,42,0.75)";
					this.ctx.fillRect(cx - tw / 2, 4, tw, 18);
					this.ctx.fillStyle = color;
					this.ctx.fillText(label, cx, 18);
				}
			});
		}
	}

	roundRect(x, y, w, h, r) {
		this.ctx.beginPath();
		this.ctx.moveTo(x + r, y);
		this.ctx.lineTo(x + w - r, y);
		this.ctx.quadraticCurveTo(x + w, y, x + w, y + r);
		this.ctx.lineTo(x + w, y + h);
		this.ctx.lineTo(x, y + h);
		this.ctx.lineTo(x, y + r);
		this.ctx.quadraticCurveTo(x, y, x + r, y);
		this.ctx.closePath();
		this.ctx.fill();
	}
}
