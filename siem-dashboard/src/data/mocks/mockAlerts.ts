import type { SecurityAlert } from "@/types/alert";

export const MOCK_ALERTS: SecurityAlert[] = [
	{
		id: "alrt-001",
		timestamp: "2026-12-04T12:14:00Z",
		title: "Multiple Failed SSH Logins",
		sourceIp: "185.220.101.42",
		targetHost: "10.0.10.15",
		ruleCategory: "Brute Force",
		severity: "medium",
		status: "resolved",
		description:
			"45 failed SSH login attempts for user root within 60 seconds.",
		history: [],
	},
	{
		id: "alrt-002",
		timestamp: "2026-12-04T12:18:30Z",
		title: "Successful SSH Login After Brute Force",
		sourceIp: "185.220.101.42",
		targetHost: "10.0.10.15",
		ruleCategory: "Initial Access",
		severity: "critical",
		status: "open",
		description:
			"Accepted publickey/password login from previously flagged IP.",
		history: ["alrt-001"],
	},
	{
		id: "alrt-003",
		timestamp: "2026-12-04T13:02:11Z",
		title: "Suspicious SQL Payload in Query Parameter",
		sourceIp: "91.132.147.88",
		targetHost: "10.0.20.8",
		ruleCategory: "Web Attack",
		severity: "high",
		status: "investigating",
		description: "WAF detected UNION SELECT pattern on /api/v1/users endpoint.",
		history: [],
	},
	{
		id: "alrt-004",
		timestamp: "2026-12-04T13:35:00Z",
		title: "Unusual Outbound DNS Tunneling Traffic",
		sourceIp: "10.0.10.15",
		targetHost: "198.51.100.77",
		ruleCategory: "Exfiltration",
		severity: "critical",
		status: "open",
		description:
			"High-entropy TXT queries sent at abnormal frequency from internal host.",
		history: ["alrt-001", "alrt-002"],
	},
];
