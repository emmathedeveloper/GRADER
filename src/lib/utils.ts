export { cn } from "cn"


export function bytesToMB(bytes: number): string {
	// Check if the input is not valid
	if (isNaN(bytes) || bytes < 0) {
		throw new Error(
			"Invalid input: Please provide a non-negative number of bytes.",
		);
	}

	// Convert bytes to MB and round it to two decimal places
	const mb = Math.floor(bytes / (1024 * 1024));
	return mb.toFixed(2);
}