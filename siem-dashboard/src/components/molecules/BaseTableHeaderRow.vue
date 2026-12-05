<script setup lang="ts">
import { valueAlignments } from "@/statics/valueAlignments";
import type { TableHeaderFields } from "@/types/table";
import { generateKey } from "@/utils/generateKey";
import BaseTableCell from "../atoms/BaseTableCell.vue";
import BaseTableHeaderCell from "./BaseTableHeaderCell.vue";

type Props = {
    tableFields: TableHeaderFields[];
    disableSort?: boolean;
};

const { tableFields, disableSort = false } = defineProps<Props>();
</script>

<template>
    <thead class="bg-indigo-900 border-b border-indigo-200">
        <tr>
            <BaseTableHeaderCell v-for="header in tableFields" :key="generateKey(header, 'header')" :field="header"
                :content-alignment="valueAlignments[header]" :disable-sort="disableSort" />
            <BaseTableCell :is-header="true" :key="generateKey('action', 'header')">Action</BaseTableCell>
        </tr>
    </thead>
</template>