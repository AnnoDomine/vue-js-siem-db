<script setup lang="ts">
import { useAlertStore } from "@/stores/alerts";

type Props = {
    id: string;
};
const { id } = defineProps<Props>();
</script>

<template>
    <button type="button" class="cursor-pointer"
        @click="$router.push({ name: 'alert', params: { id } })">Details</button>
</template>