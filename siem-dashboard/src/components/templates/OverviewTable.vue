<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useAlertStore } from "@/stores/alerts";
import SocTable from "../organisms/SocTable.vue";

const store = useAlertStore();
const { alertList } = storeToRefs(store);
</script>

<template>
    <section class="max-w-full">
        <SocTable table-type="overview" :list="alertList"
            :visible-fields='["id", "title", "status", "severity", "sourceIp", "targetHost", "timestamp"]'
            key="overview_table" status-changeable />
    </section>
</template>