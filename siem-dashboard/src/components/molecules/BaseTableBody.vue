<script setup lang="ts">
import { valueAlignments } from "@/statics/valueAlignments";
import { useAlertStore } from "@/stores/alerts";
import type { SecurityAlert } from "@/types/alert";
import type { TableHeaderFields } from "@/types/table";
import { generateKey } from "@/utils/generateKey";
import BaseTableCell from "../atoms/BaseTableCell.vue";
import SeverityChip from "../atoms/SeverityChip.vue";
import SelectEntryButton from "./SelectEntryButton.vue";
import StatusSelect from "./StatusSelect.vue";

type Props = {
    list: SecurityAlert[];
    tableFields: TableHeaderFields[];
    statusChangeable?: boolean;
};

const { statusChangeable = false } = defineProps<Props>();

const { isHistoryEntry } = useAlertStore();
</script>

<template>
    <tbody>
        <tr v-for="alert in list" :key="alert.id" class="border-b border-indigo-100">
            <BaseTableCell v-for="field in tableFields" :key="generateKey(alert.id, field)"
                :slot-alignment="valueAlignments[field]"
                :class="isHistoryEntry(alert.id) ? 'opacity-25' : 'opacity-100'">
                <SeverityChip v-if="field === 'severity'" :severity="alert.severity" />
                <StatusSelect v-else-if="field === 'status'" :id="alert.id" :status="alert.status"
                    :status-changeable="statusChangeable" @click.stop />
                <span v-else>{{ alert[field] }}</span>
            </BaseTableCell>
            <BaseTableCell :key="generateKey(alert.id, 'action')" slot-alignment="center">
                <SelectEntryButton :id="alert.id" />
            </BaseTableCell>
        </tr>
    </tbody>
</template>