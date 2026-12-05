<script setup lang="ts">
import { computed } from "vue";
import { useAlertStore } from "@/stores/alerts";
import type { AlertStatus } from "@/types/alert";

type Props = {
	id: string;
	status: AlertStatus;
	statusChangeable?: boolean;
};

const { id, status, statusChangeable = false } = defineProps<Props>();

const { updateAlertStatus, isHistoryEntry } = useAlertStore();

const statusValue: Record<AlertStatus, string> = {
	open: "Open",
	investigating: "Investigation",
	resolved: "Resolved",
	false_positive: "False/Positive",
};
const isResolved = computed(() => status === "resolved");
const isHistory = computed(() => isHistoryEntry(id));

const isDisabled = computed(() => isResolved.value || isHistory.value);

const options: AlertStatus[] = [
	"open",
	"investigating",
	"false_positive",
	"resolved",
];

function selectNewStatus(event: Event) {
	const target = event.target as HTMLSelectElement;
	if (!isDisabled.value) {
		updateAlertStatus(id, target.value as AlertStatus);
	}
}
</script>

<template>
    <select v-if="statusChangeable" :value="status" @change="selectNewStatus" :disabled="isDisabled"
        :class="['w-40 bg-slate-950', isResolved && !isHistory ? 'opacity-25' : 'opacity-100', isDisabled ? 'cursor-not-allowed' : 'cursor-pointer']">
        <option v-for="option in options" :key="option" :value="option">
            {{ statusValue[option] }}
        </option>
    </select>
    <span v-else class="w-40">{{ statusValue[status] }}</span>
</template>