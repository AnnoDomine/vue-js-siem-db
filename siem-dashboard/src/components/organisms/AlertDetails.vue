<script setup lang="ts">
import { storeToRefs } from "pinia";
import { computed } from "vue";
import { useAlertStore } from "@/stores/alerts";
import BaseTypography from "../atoms/BaseTypography.vue";
import SeverityChip from "../atoms/SeverityChip.vue";
import DetailInformation from "../molecules/DetailInformation.vue";
import StatusSelect from "../molecules/StatusSelect.vue";

const store = useAlertStore();
const { selectedEntry } = storeToRefs(store);

const isStatusChageable = computed(
	() =>
		selectedEntry.value?.status !== "resolved" &&
		!store.isHistoryEntry(selectedEntry.value?.id || ""),
);
</script>

<template>
    <div v-if="selectedEntry" class="flex flex-col gap-5 max-w-full mb-4 border-b pb-5">
        <div class="flex flex-row gap-5 border-b pb-5 items-baseline justify-between">
            <BaseTypography variant="h3" class="font-bold">{{ selectedEntry.title }}</BaseTypography>
            <button type="button" class="cursor-pointer" @click="$router.push({ name: 'home' })">X</button>
        </div>
        <div class="flex flex-col gap-5">
            <DetailInformation label="ID">{{ selectedEntry.id }}</DetailInformation>
            <DetailInformation label="Source">{{ selectedEntry.sourceIp }}</DetailInformation>
            <DetailInformation label="Target">{{ selectedEntry.targetHost }}</DetailInformation>
            <DetailInformation label="Rule category">{{ selectedEntry.ruleCategory }}</DetailInformation>
            <DetailInformation label="Severity">
                <SeverityChip :severity="selectedEntry.severity" />
            </DetailInformation>
            <DetailInformation label="Status">
                <StatusSelect :id="selectedEntry.id" :status="selectedEntry.status" @click.stop
                    :status-changeable="isStatusChageable" />
            </DetailInformation>
            <DetailInformation label="Description">{{ selectedEntry.description }}</DetailInformation>
        </div>
    </div>
</template>