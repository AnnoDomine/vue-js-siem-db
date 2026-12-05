<script setup lang="ts">
import type { SecurityAlert } from "@/types/alert";
import type { TableHeaderFields } from "@/types/table";
import { generateKey } from "@/utils/generateKey";
import BaseTableBody from "../molecules/BaseTableBody.vue";
import BaseTableHeaderRow from "../molecules/BaseTableHeaderRow.vue";

type Props = {
	tableType: "overview" | "history";
	visibleFields: TableHeaderFields[];
	list: SecurityAlert[];
	statusChangeable?: boolean;
	disableSort?: boolean;
};

defineProps<Props>();
</script>

<template>
    <table class="rounded-md border border-indigo-100">
        <BaseTableHeaderRow :table-fields='visibleFields' :key="generateKey(tableType, 'table_header_row')"
            :disable-sort="disableSort" />
        <BaseTableBody :list="list" :table-fields='visibleFields' :key="generateKey(tableType, 'table_body')"
            :status-changeable="statusChangeable" />
    </table>
</template>