<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useAlertStore } from "@/stores/alerts";
import BaseTypography from "../atoms/BaseTypography.vue";
import AlertDetails from "../organisms/AlertDetails.vue";
import SocTable from "../organisms/SocTable.vue";

const store = useAlertStore();
const { selectedHistoryEntries } = storeToRefs(store);
</script>

<template>
    <section class="max-w-full">
        <AlertDetails />
        <section v-if="selectedHistoryEntries.length > 0">
            <BaseTypography variant="h4" class="mb-4 font-bold">History (newest -> oldest)</BaseTypography>
            <SocTable table-type="history" :list="selectedHistoryEntries"
                :visible-fields='["id", "title", "status", "severity", "sourceIp", "targetHost", "timestamp"]'
                key="history_table" disable-sort />
        </section>
    </section>
</template>