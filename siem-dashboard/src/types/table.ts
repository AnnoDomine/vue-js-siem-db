import type { SecurityAlert } from "./alert";

export type Order = "asc" | "desc";

export type SortBy = {
	order: Order;
	field: keyof SecurityAlert;
};

/**
 * Fields visible inside the table
 */
export type TableHeaderFields = Extract<
	keyof SecurityAlert,
	| "id"
	| "title"
	| "sourceIp"
	| "targetHost"
	| "severity"
	| "status"
	| "timestamp"
>;
