import type { TableHeaderFields } from "@/types/table";

/**
 * Value alignments in table by field.
 */
export const valueAlignments: Record<
	TableHeaderFields,
	"left" | "center" | "right"
> = {
	id: "center",
	title: "left",
	status: "left",
	severity: "center",
	sourceIp: "left",
	targetHost: "left",
	timestamp: "right",
};
