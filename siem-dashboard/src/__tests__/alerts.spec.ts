import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it } from "vitest";
import { useAlertStore } from "@/stores/alerts";

describe("useAlertStore", () => {
	beforeEach(() => {
		setActivePinia(createPinia());
	});

	it("should load mock state", () => {
		const store = useAlertStore();
		// 4 items in initial mocked state
		expect(store.alertList).toHaveLength(4);

		// First item have id 'alrt-001'
		const firstId = store.alertList[0]?.id;
		expect(firstId).toBe("alrt-001");
	});

	it("should sort list", () => {
		const store = useAlertStore();

		// Initial field: 'id' and order 'asc'
		expect(store.sort.order).toBe("asc");
		expect(store.sort.field).toBe("id");

		store.changeSort("id");
		expect(store.sort.order).toBe("desc");
		expect(store.sort.field).toBe("id");

		store.changeSort("timestamp");
		expect(store.sort.order).toBe("asc");
		expect(store.sort.field).toBe("timestamp");
	});

	it("should add new entry when change alert status", () => {
		const store = useAlertStore();
		expect(store.alertList).toHaveLength(4);

		// Change status of 'alrt-004' as it is not a history entry
		store.updateAlertStatus("alrt-004", "investigating");
		expect(store.alertList.find((e) => e.id === "alrt-005")).toBeDefined();
		expect(store.alertList).toHaveLength(5);

		// Try again with the same entry. No entry should be generated as 'alrt-004' is now a history entry.
		store.updateAlertStatus("alrt-004", "resolved");
		expect(store.alertList.find((e) => e.id === "alrt-006")).not.toBeDefined();
		expect(store.alertList).toHaveLength(5);

		// No entry should be generated if the status does not change
		store.updateAlertStatus("alrt-005", "investigating");
		expect(store.alertList.find((e) => e.id === "alrt-006")).not.toBeDefined();
		expect(store.alertList).toHaveLength(5);

		// No entry should be generated if the id is not present
		store.updateAlertStatus("alrt-100", "investigating");
		expect(store.alertList.find((e) => e.id === "alrt-006")).not.toBeDefined();
		expect(store.alertList).toHaveLength(5);
	});

	it("should handle history entries correct", () => {
		const store = useAlertStore();

		expect(store.isHistoryEntry("alrt-001")).toBe(true);

		// 'alrt-004' is not a history entry
		expect(store.isHistoryEntry("alrt-004")).toBe(false);
	});

	it("should select an entry", () => {
		const store = useAlertStore();

		// Inital no alert is selected
		expect(store.selectedEntry).toBeUndefined();

		// Select the 'alrt-004' entry.
		store.selectEntry("alrt-004");
		expect(store.selectedEntry?.id).toBe("alrt-004");

		// If the alert status is changed, the selected entry is changed too
		store.updateAlertStatus("alrt-004", "investigating");
		expect(store.selectedEntry?.id).toBe("alrt-005");

		// When we close the detail panel, no entry should be selected anymore.
		store.closeDetailPanel();
		expect(store.selectedEntry).toBeUndefined();

		// If the detail panel has no selected alert, a status change should not open the detail panel by selecting an alert.
		store.updateAlertStatus("alrt-005", "resolved");
		expect(store.selectedEntry).toBeUndefined();
	});

	it("should list the history, if present", () => {
		const store = useAlertStore();

		// alrt-001 do not have a history.
		store.selectEntry("alrt-001");
		expect(store.selectedHistoryEntries).length(0);
		// alrt-002 do have a history.
		store.selectEntry("alrt-002");
		expect(store.selectedHistoryEntries).not.length(0);
	});
});
