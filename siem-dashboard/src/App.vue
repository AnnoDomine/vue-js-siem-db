<script setup lang="ts">
import { storeToRefs } from "pinia";
import { RouterView } from "vue-router";
import BaseTypography from "@/components/atoms/BaseTypography.vue";
import OverviewTable from "@/components/templates/OverviewTable.vue";
import DetailPanel from "./components/templates/DetailPanel.vue";
import { useAlertStore } from "./stores/alerts";

const store = useAlertStore();
const { selectedEntry } = storeToRefs(store);
</script>

<template>
  <div class="max-w-full justify-center flex-col items-center flex m-5 gap-5">
    <header class="max-w-full">
      <BaseTypography class="font-bold text-indigo-400 my-auto" variant="h1">SOC Alert triage dashboard (DEMO)
      </BaseTypography>
    </header>
    <main class="max-w-full">
      <RouterView />
    </main>
  </div>
</template>
