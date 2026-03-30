export class AnimationController {
	constructor() {
		this.timers = [];
		this.isPlaying = false;
	}

	schedule(steps, currentStepRef, onStep, speed) {
		this.cancel();
		this.isPlaying = true;
		const delay = this._calcDelay(speed);
		let idx = currentStepRef.current;

		const run = () => {
			if (!this.isPlaying) return;
			if (idx >= steps.length - 1) {
				this.isPlaying = false;
				onStep(steps.length - 1, true);
				return;
			}
			idx++;
			onStep(idx, false);
			const t = setTimeout(run, delay);
			this.timers.push(t);
		};

		const t = setTimeout(run, delay);
		this.timers.push(t);
	}

	cancel() {
		this.timers.forEach(clearTimeout);
		this.timers = [];
		this.isPlaying = false;
	}

	_calcDelay(speed) {
		// speed 1~10, delay 1000ms~100ms
		return Math.max(50, 1100 - speed * 100);
	}
}
