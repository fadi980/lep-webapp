<script setup lang="ts">
import type { Store } from 'src/model/store';

const props = defineProps<{
  store: Store | undefined;
}>();
</script>

<template>
    <!-- store page header component-->
    <q-banner class="bg-blue text-white q-mt-md"  style="width: 100%;">
        <q-icon name="store" size="2rem" />
        <span class="text-h6 q-ml-md">Welcome to {{ store?.name }} Store!</span>
        <q-btn flat label="Explore Products" class="q-ml-md" color="white" />
        <q-btn flat label="Contact Us" class="q-ml-md" color="white" />
    </q-banner>
</template>