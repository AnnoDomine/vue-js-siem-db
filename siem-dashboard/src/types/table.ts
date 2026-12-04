import type { SecurityAlert } from "./alert";

export type SortBy = {
  order: "asc" | "desc";
  field: keyof SecurityAlert;
};

export type TableHeaderFields = Extract<
  keyof SecurityAlert,
  "id" | "title" | "sourceIp" | "targetHost" | "severity" | "status" | "timestamp"
>;
