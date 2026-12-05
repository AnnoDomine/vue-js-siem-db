<script setup lang="ts">
import { storeToRefs } from "pinia";
import { computed } from "vue";
import BaseTableCell from "@/components/atoms/BaseTableCell.vue";
import { useAlertStore } from "@/stores/alerts";
import type { TableHeaderFields } from "@/types/table";

const fieldValues: Record<TableHeaderFields, string> = {
	id: "ID",
	title: "Title",
	sourceIp: "Source",
	targetHost: "Target",
	severity: "Severity",
	status: "Status",
	timestamp: "Date/Time",
};

type Props = {
	field: TableHeaderFields;
	contentAlignment?: "left" | "center" | "right";
	disableSort?: boolean;
};

const { field, contentAlignment, disableSort = false } = defineProps<Props>();

const store = useAlertStore();
// Sort stay as refer and changes are recognised correct
const { sort } = storeToRefs(store);
const { changeSort } = store;

const isSortedBy = computed(() => field === sort.value.field);

const cellStyle = computed(() => {
	if (disableSort) {
		return "font-bold";
	}
	return "font-bold cursor-pointer";
});

function handleClick() {
	if (!disableSort) {
		changeSort(field);
	}
}
</script>

<template>
	<BaseTableCell :class="cellStyle" isHeader :slotAlignment="contentAlignment" @click="handleClick()">
		<span v-if="isSortedBy && !disableSort" class="pr-2">{{ sort.order === "asc" ? "↑" : "↓" }}</span>{{
			fieldValues[field] }}
	</BaseTableCell>
</template>