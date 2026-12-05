<script setup lang="ts">
import { storeToRefs } from "pinia";
import { onUnmounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import DetailPanel from "@/components/templates/DetailPanel.vue";
import { useAlertStore } from "@/stores/alerts";

const route = useRoute();
const router = useRouter();
const store = useAlertStore();

const { selectedEntry } = storeToRefs(store);

watch(
	() => route.params.id,
	(id) => {
		if (typeof id === "string") {
			store.selectEntry(id);
			if (!store.selectedEntry) {
				router.replace({ name: "not_found" });
			}
		}
	},
	{ immediate: true },
);

watch(
	() => selectedEntry.value?.id,
	(newId) => {
		if (newId && newId !== route.params.id) {
			router.push({ name: "alert", params: { id: newId } });
		}
	},
);
onUnmounted(() => store.closeDetailPanel());
</script>

<template>
	<DetailPanel key="detail_panel" />
</template>