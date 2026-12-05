import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { MOCK_ALERTS } from "@/data/mocks/mockAlerts";
import type { AlertStatus, SecurityAlert } from "@/types/alert";
import type { Order, SortBy } from "@/types/table";
import { sortArray } from "@/utils/sortArray";

export const useAlertStore = defineStore("alerts", () => {
	/** List state */
	const mockedAlerts = ref<SecurityAlert[]>(MOCK_ALERTS);
	/** List of deduplicated history entries */
	const historyEntries = computed(
		() => new Set(mockedAlerts.value.flatMap((val) => val.history)),
	);
	/** Sort state */
	const sort = ref<SortBy>({ field: "id", order: "asc" });
	/** Selected entry */
	const selected = ref<string | undefined>();

	/** Helper function to define sort order */
	function changeOrder(current: Order) {
		return current === "asc" ? "desc" : "asc";
	}

	/**
	 * Function to change sorting.
	 * Auto applied ascendence or descendece state.
	 * If the sorting field is not already selected as sorting field, ordering is ascendece by default.
	 *
	 * @param field - Sorting field.
	 */
	function changeSort(field: keyof SecurityAlert) {
		if (sort.value.field === field) {
			sort.value = { field, order: changeOrder(sort.value.order) };
			return;
		}
		sort.value = { field, order: "asc" };
	}

	/**
	 * Checks if the requested entry is a history entry to deisable alert status changes.
	 *
	 * @param id - Id of the requested entry.
	 * @returns - True if the entry is a history entry. Otherwise false.
	 */
	function isHistoryEntry(id: string): boolean {
		return historyEntries.value.has(id);
	}

	/**
	 * Function to change alert status.
	 * This function generates a new list entry with the changed entry as history item.
	 *
	 * @param id - ID of the entry to change
	 * @param newStatus - Status to update
	 */
	function updateAlertStatus(id: string, newStatus: AlertStatus) {
		const entry = mockedAlerts.value.find((val) => val.id === id);
		// Early return.
		// We can not update a alert status, if there is no alert.
		// History entries are not changeable.
		// Unchanged status should not process.
		if (!entry || isHistoryEntry(id) || entry.status === newStatus) {
			return;
		}
		// Calculate the next possible id numeric.
		// In real world the id is not calculated on the index because of overwrite when deleted items in between
		// Best would be a uuid to minimize duplexed ids.
		const nextIdx = mockedAlerts.value.length + 1;
		// Generate the prefixed id if pad filled 0 to have a 3 digit long id suffix.
		const newId = `alrt-${String(nextIdx).padStart(3, "0")}`;
		// Add the entry id to the history for the new entry
		const history: string[] = Array.from(new Set([...entry.history, id]));
		// Build the new entry and add it to the mockedAlerts.
		const newEntry: SecurityAlert = {
			...entry,
			id: newId,
			timestamp: new Date().toISOString(),
			status: newStatus,
			history,
		};
		mockedAlerts.value = [...mockedAlerts.value, newEntry];

		// If the current detail panel shows the details of the alert which is changed, change the detail panel to the new alert.
		if (selected.value === id) {
			selected.value = newId;
		}
	}

	/**
	 * Sorted alert list for the rendered table.
	 */
	const alertList = computed(() =>
		[...mockedAlerts.value].sort((alert_a, alert_b) =>
			sortArray(
				alert_a[sort.value.field],
				alert_b[sort.value.field],
				sort.value.order,
			),
		),
	);

	/**
	 * Returns the selected alert entry for the detail panel.
	 * Undefined if no alert is selected.
	 */
	const selectedEntry = computed(() => {
		if (!selected.value) {
			return undefined;
		}
		return mockedAlerts.value.find((val) => val.id === selected.value);
	});

	/**
	 * Selects an alert to show in the detail panel
	 * @param id - Alert ID to select
	 */
	function selectEntry(id: string) {
		selected.value = id;
	}

	/**
	 * Change the selected alert to 'undefined' to close the detail panel.
	 */
	function closeDetailPanel() {
		selected.value = undefined;
	}

	/**
	 * If a alert is selected to show details, map the history entries and return them.
	 */
	const selectedHistoryEntries = computed(() => {
		if (!selectedEntry.value) {
			return [];
		}

		// Map the history entries and sort them by timestamp desc.
		return mockedAlerts.value
			.filter((enrty) => selectedEntry.value?.history.includes(enrty.id))
			.sort((e_a, e_b) => sortArray(e_a.timestamp, e_b.timestamp, "desc"));
	});

	return {
		alertList,
		sort,
		changeSort,
		updateAlertStatus,
		isHistoryEntry,
		selectedEntry,
		selectEntry,
		closeDetailPanel,
		selectedHistoryEntries,
	};
});
