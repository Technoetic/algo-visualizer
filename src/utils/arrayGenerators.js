export function generateRandomArray(size, min = 1, max = 99) {
	const arr = [];
	const seen = new Set();
	while (arr.length < size) {
		const val = Math.floor(Math.random() * (max - min + 1)) + min;
		if (!seen.has(val)) {
			seen.add(val);
			arr.push(val);
		}
	}
	return arr;
}

export function generateSortedArray(size, min = 1, max = 99) {
	return generateRandomArray(size, min, max).sort((a, b) => a - b);
}
