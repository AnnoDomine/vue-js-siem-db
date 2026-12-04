<script setup lang="ts">
import { useAlertStore } from '@/stores/alerts';
import BaseTableCell from '@/components/atoms/BaseTableCell.vue';
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import type { TableHeaderFields } from '@/types/table';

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
    field: TableHeaderFields,
    contentAlignment?: "left" | "center" | "right"
};

const { field, contentAlignment } = defineProps<Props>();

const store = useAlertStore();
// Sort stay as refer and changes are recognised correct
const { sort } = storeToRefs(store);
const { changeSort } = store;

const isSortedBy = computed(() => field === sort.value.field);
</script>

<template>
    <BaseTableCell class="font-bold cursor-pointer" isHeader :slotAlignment="contentAlignment"
        @click="changeSort(field)">
        {{ fieldValues[field] }} <span v-if="isSortedBy">{{ sort.order === "asc" ? "↑" : "↓" }}</span>
    </BaseTableCell>
</template>