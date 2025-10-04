<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { Product } from 'src/model/product';
import { StoreDataSource } from 'src/data/StoreDataSource';
import ShoppingProductCard from 'src/components/store/ShoppingProductCard.vue';
import { useAuthStore } from 'src/stores/auth';
import { customerService } from 'src/services/CustomerService';
import StoreProductCategorySelector from 'src/components/store/StoreProductCategorySelector.vue';
import { LEPDebug, DebugLevel } from 'src/general/debug';

const products = ref<Product[]>();
const isLoading = ref(false);
const error = ref<string | null>(null);
const categoryId = ref('0');
const subcategoryId = ref('0');
const authStore = useAuthStore();

const props = defineProps<{
    storeId?: string;
}>();

const fetchProducts = async () => {
    try {
        // Get products for the store
        LEPDebug.log(`Fetching products for store ID: ${props.storeId}`, DebugLevel.trace);
        if (props.storeId) {
            const productsResult = await StoreDataSource.GetProductsByStoreId(props.storeId, categoryId.value, subcategoryId.value);
            products.value = productsResult ?? [];
        } else {
            products.value = [];
        }
        error.value = null;
    } catch (err) {
        error.value = err instanceof Error ? err.message : 'Failed to load users';
    } finally {
        isLoading.value = false;
    }
};

const QuanitytyChange = (product: Product, quantity: number) => {
    LEPDebug.log(`Quantity changed for product ${product.name}: ${quantity}`, DebugLevel.trace);
    if (authStore.isAuthenticated) {
        LEPDebug.log(`Updating cart for product ${product.name} with quantity ${quantity}`, DebugLevel.trace);
        customerService.UpdateCustomerCart(authStore.currentUser?.id || '0', props.storeId || '', { productId: product.id, quantity })
            .then((response) => {
                LEPDebug.log(`Cart updated for product ${product.name}. Response Code: ${response.status}`, DebugLevel.info);
                LEPDebug.log(`Cart updated successfully for product ${product.name}`, DebugLevel.trace);
                authStore.cart = response.data;
            })
            .catch((error) => {
                LEPDebug.log(`Failed to update cart for product ${product.name}: ${error instanceof Error ? error.message : 'Unknown error'}`, DebugLevel.error);
            });
    }
};

const getInCartQuantity = (productId: string): number => {
    if (!props.storeId) {
        return 0;
    }
    if (!authStore.cart) {
        return 0;
    }
    return authStore.cart?.carts.find(cart => cart.storeId == props.storeId)?.products.find(product => product.productId === productId)?.quantity || 0;
};

const onCategorySelected = async (selectedCategoryId: string, selectedSubcategoryId: string) => {
    LEPDebug.log(`[Product Explorer]: Category selected: ${selectedCategoryId}, Subcategory: ${selectedSubcategoryId}`, DebugLevel.trace);
    categoryId.value = selectedCategoryId;
    subcategoryId.value = selectedSubcategoryId;
    await fetchProducts();
};

onMounted(async () => {
    LEPDebug.log(`[StoreExploreProducts]: Fetching store data. Store ID: ${props.storeId}`, DebugLevel.trace);
    await fetchProducts();
});
</script>


<template>
    <StoreProductCategorySelector v-if="props.storeId" :storeId="props.storeId" :onCategorySelected="onCategorySelected" />
    <div class="q-pa-md row ">
        <ShoppingProductCard v-for="product in products" :key="product.id" :product="product"
            :quantity="getInCartQuantity(product.id)" :onQuanitytyChange="QuanitytyChange" />
    </div>
</template>
