import type { Order } from "@/types/table";

/**
 * Helper function to sort array.
 * Optional argument for order asc | desc
 *
 * @param a - Value to compare with argument 'b'
 * @param b - Value to compare with argument 'a'
 * @param order - Order direction. Ascedenc or descedenc. "asc" by default.
 * @returns - Sorting number for Array.sort
 */
export function sortArray<T>(a: T, b: T, order: Order = "asc"): number {
	if (a > b) {
		return order === "asc" ? 1 : -1;
	} else if (a < b) {
		return order === "asc" ? -1 : 1;
	} else {
		return 0;
	}
}
