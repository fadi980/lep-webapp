<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
    quantity: number,
    onQuanitytyChange?: (quantity: number) => void;
}>();

const _quantity = ref<number>(props.quantity);

const QuanitytyChange = () => {
  if (props.onQuanitytyChange) {
    props.onQuanitytyChange(_quantity.value);
  }
};

</script>

<template>
    <div class="bar column q-pa-none q-ma-none">
        <q-btn flat round icon="delete" size="xs" @click="_quantity = 0; QuanitytyChange();" />
        <span class="text-xs">{{_quantity}}</span>
        <q-btn flat round icon="add" size="xs" @click="_quantity++; QuanitytyChange();" />
        <q-btn flat round icon="remove" size="xs"
            @click="_quantity > 0 ? _quantity-- : 0; QuanitytyChange();" />
    </div>
</template>

<style scoped>
.bar {
  background: transparent;
  padding: 0;
  margin: 0 5 0 0; 
  border-radius: 18px !important;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  z-index: 1;
  align-items: center;
  border: 1px solid #f0f0f0 !important;
}
</style>