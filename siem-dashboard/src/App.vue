<script setup lang="ts">
import BaseTypography from "@/components/atoms/BaseTypography.vue";
import SocTable from "./components/organisms/SocTable.vue";
</script>

<template>
  <div>
    <header class="max-w-full">
      <BaseTypography class="font-bold text-emerald-400 my-auto" variant="h1">SOC Alert triage dashboard (DEMO)
      </BaseTypography>
    </header>
    <main>
      <SocTable />
    </main>
  </div>
</template>

<style scoped></style>
