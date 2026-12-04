<script setup lang="ts">
import type { AlertSeverity } from "@/types/alert";

defineProps<{
  severity: AlertSeverity;
}>();

const severityStyles: Record<AlertSeverity, string> = {
  low: "bg-slate-500/15 text-slate-300 border-slate-500/30",
  medium: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  high: "bg-orange-500/15 text-orange-300 border-orange-500/30",
  critical: "bg-red-500/15 text-red-400 border-red-500/40",
};
</script>

<template>
  <span
    :class="[
      'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide',
      severityStyles[severity],
    ]"
  >
    {{ severity }}
  </span>
</template>
