<script setup lang="ts">
import { useAlertStore } from '@/stores/alerts';
import type { AlertStatus } from '@/types/alert';
import { computed } from 'vue';

type Props = {
    id: string,
    status: AlertStatus,
}

const { id, status } = defineProps<Props>();

const { updateAlertStatus, isHistoryEntry } = useAlertStore();

const statusValue: Record<AlertStatus, string> = {
    open: "Open",
    investigating: "Investigation",
    resolved: "Resolved",
    false_positive: "False/Positive",
};
const isDisabled = computed(() => status === "resolved" || isHistoryEntry(id));

const options: AlertStatus[] = ["open", "investigating", "false_positive", "resolved"];

function selectNewStatus(event: Event) {
    const target = event.target as HTMLSelectElement;
    if (!isDisabled.value) {
        updateAlertStatus(id, target.value as AlertStatus);
    }
}
</script>

<template>
    <select :value="status" @change="selectNewStatus" :disabled="isDisabled">
        <option v-for="option in options" :key="option" :value="option">
            {{ statusValue[option] }}
        </option>
    </select>
</template>