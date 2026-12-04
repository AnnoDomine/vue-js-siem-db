// Alert severity level
export type AlertSeverity = "low" | "medium" | "high" | "critical";

// Alert status
export type AlertStatus = "open" | "investigating" | "resolved" | "false_positive";

export interface SecurityAlert {
    // UUID of alert
	id: string;
    // ISO-8601 human readable timestamp of alert entry
	timestamp: string;
    // Alert titee
	title: string;
    // IP of source where alert comes from
	sourceIp: string;
    // IP of target host
	targetHost: string;
    // Category of the alert rule
	ruleCategory: string;
    // Alert Severity
	severity: AlertSeverity;
    // Current alert status
	status: AlertStatus;
    // Alert description for more details
	description: string;
    // History of alert to recognise changes. Points to ids of other entries
    history: Array<string>
}