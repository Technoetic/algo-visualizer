import { COLORS } from "../utils/constants.js";

export class ColorFeedbackSystem {
	getBubbleSortColor(index, state) {
		if (state.done) return COLORS.SORTED;
		if (state.sorted?.includes(index)) return COLORS.SORTED;
		if (state.comparing) {
			if (state.comparing.includes(index)) {
				return state.swapped ? COLORS.SWAPPING : COLORS.COMPARING;
			}
		}
		return COLORS.DEFAULT;
	}

	getBinarySearchColor(index, state) {
		if (state.found && index === state.mid) return COLORS.FOUND;
		if (state.done && !state.found) return COLORS.OUT_OF_RANGE;
		if (index === state.mid) return COLORS.MID_POINTER;
		if (index === state.left) return COLORS.LEFT_POINTER;
		if (index === state.right) return COLORS.RIGHT_POINTER;
		if (index < state.left || index > state.right) return COLORS.OUT_OF_RANGE;
		return COLORS.DEFAULT;
	}
}
