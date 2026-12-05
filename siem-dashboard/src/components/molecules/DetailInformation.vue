<script setup lang="ts">
import BaseTypography from "../atoms/BaseTypography.vue";

type Props = {
	label: string;
};

defineProps<Props>();
</script>

<template>
    <div class="flex flex-col lg:flex-row gap-1 lg:gap-5 max-w-full">
        <BaseTypography class="w-50 font-bold">{{ label }}</BaseTypography>
        <BaseTypography class="max-w-full">
            <slot>---</slot>
        </BaseTypography>
    </div>
</template>