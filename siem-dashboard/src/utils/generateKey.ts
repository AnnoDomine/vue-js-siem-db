/**
 * Helper function to generate table cell keys.
 * @param id - ID of the key.
 * @param field - Additional field identifier.
 * @returns - Generated cell component key value.
 */
export function generateKey(id: string, field: string): string {
	return `${id}_${field}_cell`;
}
