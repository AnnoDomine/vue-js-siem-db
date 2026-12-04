<script setup lang="ts">
import { computed } from 'vue';

const typographyStyles = {
    h1: "text-3xl md:text-5xl lg:text-6xl",
    h2: "text-2xl md:text-3xl lg:text-3xl",
    h3: "text-xl md:text-xl lg:text-2xl",
    h4: "text-lg md:text-lg lg:text-xl",
    h5: "text-base md:text-base lg:text-lg",
    h6: "text-base",
    subtitle1: "text-base md:text-base lg:text-lg",
    subtitle2: "text-sm md:text-sm lg:text-base",
    body1: "text-sm md:text-sm lg:text-base",
    body2: "text-sm",
    button: "text-base",
    caption: "text-base",
    overline: "text-base",
} as const;

type Props = {
    variant?: keyof typeof typographyStyles,
};

const { variant = "body1" } = defineProps<Props>();

const htmlTag = computed(() => {
    if (variant === "caption" || variant === "overline") {
        return "span";
    };
    if (variant.startsWith("h")) {
        return variant
    }
    return "p"
})
</script>

<template>
    <component :is="htmlTag" :class="typographyStyles[variant]">
        <slot />
    </component>
</template>