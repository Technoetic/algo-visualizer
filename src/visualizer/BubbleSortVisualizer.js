import { Visualizer } from "./Visualizer.js";
import { ColorFeedbackSystem } from "../animation/ColorFeedbackSystem.js";
import { CANVAS } from "../utils/constants.js";

export class BubbleSortVisualizer extends Visualizer {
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

		array.forEach((val, i) => {
			const x = CANVAS.BAR_PADDING + i * (barWidth + CANVAS.BAR_PADDING);
			const barHeight = (val / maxVal) * (height - 40);
			const y = height - barHeight - 20;
			const color = this.colorSystem.getBubbleSortColor(i, state);

			this.ctx.fillStyle = color;
			this.roundRect(x, y, barWidth, barHeight, CANVAS.BAR_RADIUS);

			// 값 라벨
			this.ctx.fillStyle = "#e2e8f0";
			this.ctx.font = `bold ${Math.min(CANVAS.FONT_SIZE, barWidth - 2)}px ${CANVAS.FONT_FAMILY}`;
			this.ctx.textAlign = "center";
			this.ctx.fillText(val, x + barWidth / 2, y - 4);
		});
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
