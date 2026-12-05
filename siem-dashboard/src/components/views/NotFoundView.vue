<script setup lang="ts">
import { RouterLink } from "vue-router";
import BaseTypography from "../atoms/BaseTypography.vue";
</script>

<template>
    <div class="m-20 flex flex-col justify-center items-center gap-4" key="not_found">
        <BaseTypography variant="h1">404-NOT FOUND</BaseTypography>
        <BaseTypography variant="h3">The Page you are looking for is not available!</BaseTypography>
        <BaseTypography>Or did you try something you shouldn't have? ;)</BaseTypography>
        <RouterLink :to="{ name: 'home' }">Back to Dashboard</RouterLink>
    </div>
</template>