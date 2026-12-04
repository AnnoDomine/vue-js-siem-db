<script setup lang="ts">
import { computed } from 'vue';

const cellAlignStyle = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
} as const;

type Props = {
    slotAlignment?: keyof typeof cellAlignStyle,
    isHeader?: boolean,
};

const { slotAlignment = "left", isHeader = false } = defineProps<Props>();

const htmlTag = computed(() => isHeader ? "th" : "td")
</script>

<template>
    <component :is="htmlTag" class="px-4 py-3">
        <div :class="['flex items-center ', cellAlignStyle[slotAlignment]]">
            <slot>---</slot>
        </div>
    </component>
</template>