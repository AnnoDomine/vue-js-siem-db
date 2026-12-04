<script setup lang="ts">
import type { TableHeaderFields } from '@/types/table';
import BaseTableHeaderCell from '@/components/molecules/BaseTableHeaderCell.vue';
import BaseTableCell from '@/components/atoms/BaseTableCell.vue';
import { useAlertStore } from '@/stores/alerts';
import { storeToRefs } from 'pinia';


const tableFields: TableHeaderFields[] = ["id", "title", "status", "severity", "sourceIp", "targetHost", "timestamp"];

const valueAlignments: Record<TableHeaderFields, "left" | "center" | "right"> = {
    id: "center",
    title: "left",
    status: "center",
    severity: "center",
    sourceIp: "left",
    targetHost: "left",
    timestamp: "right",
};

const store = useAlertStore();
const { alertList } = storeToRefs(store);

</script>

<template>
    <table>
        <thead>
            <BaseTableHeaderCell v-for="header in tableFields" :key="header" :field="header"
                :content-alignment="valueAlignments[header]" />
        </thead>
        <tbody v-for="alert in alertList">
            <BaseTableCell v-for="field in tableFields" :slot-alignment="valueAlignments[field]">{{ alert[field] }}
            </BaseTableCell>
        </tbody>
    </table>
</template>