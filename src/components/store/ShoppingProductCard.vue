<script setup lang="ts">
import { LEPMain } from 'src/general/lep-main';
import type { Product } from 'src/model/product';
import { ref } from 'vue';
import { useQuasar } from 'quasar';
import ShoppingProductActionBar from './ShoppingProductActionBar.vue';

const props = defineProps<{
  product: Product,
  quantity: number, //  = ref<number>(0),
  onQuanitytyChange?: (product: Product, quantity: number) => void;
}>();

const quantity = ref<number>(props.quantity || 0);
const $q = useQuasar();

const QuanitytyChange = (amount: number) => {
  quantity.value = amount;
  if (props.onQuanitytyChange) {
    props.onQuanitytyChange(props.product, quantity.value);
  }
};

// Function to resolve the image URL for Vite
const getImageUrl = (imagePath: string | undefined) => {
  if (!imagePath) {
    return '/assets/img/product-avatar.png'; // Fallback image from the public folder
  }
  try {
    // Resolve the dynamic image path
    const imgUrl = new URL(imagePath, import.meta.url);
    return imgUrl.href;
  } catch (e) {
    console.error('Error loading image:', e);
    return '/assets/img/product-avatar.png'; // Fallback if error occurs
  }
};
</script>

<template>
  <q-card class="my-card" bordered>
    <q-badge v-if="quantity > 0" color="orange" floating style="z-index: 999;">{{quantity}}</q-badge>
    <div class="cart">
        <ShoppingProductActionBar :quantity="quantity" :onQuanitytyChange="QuanitytyChange" />
    </div>
    <q-img
      :src="getImageUrl(product.imageUrl)"
      alt="Store Image"
      class="q-ma-0"
      style="width: 100%; height: 100px; margin: 0; padding: 0;"
      fit="contain"
    />
    <q-card-section class="text-center q-ma-none q-pa-none">
      {{ product.name }} <q-space /> <span class="text-grey-6">{{ product.description }}</span>
    </q-card-section>
    <q-card-section class="text-subtitle1 text-dark text-center q-pa-none q-pl-xs q-mb-md" style="height: 20px;">
      ${{ product.price }} +tax
    </q-card-section>
    <q-card-actions align="right">
      <q-btn flat round color="red" icon="favorite" size="xs" />
      <q-btn flat round color="teal" icon="thumb_up" size="xs" />
      <q-btn flat round color="primary" class="material-icons-outlined" icon="share" size="xs" />
    </q-card-actions>
  </q-card>
</template>

<style scoped>
.my-card {
  position: relative;
  margin: 10px;
  padding: 0;
  width: 200px;
  max-width: 350px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border-radius: 20px 20px 20px 20px;
}

.my-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  border-color: #bbb;
    background: linear-gradient(to bottom, #ffffff, #e9e9e9);

}

.cart {
  position: absolute;
  top: 8px;
  right: 8px;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: #f0f0f0 !important;
  padding: 0;
  margin: 0 0 0 0; 
  z-index: 1;
  align-items: center;
}

.cart--hidden {
  opacity: 0;
  pointer-events: none;
  user-select: none;
}

.my-card:hover .cart {
  opacity: 1;
}
</style>