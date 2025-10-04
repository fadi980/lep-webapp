<script setup lang="ts">

import { ref, onMounted } from 'vue';
import { useAuthStore } from 'src/stores/auth';
import { LEPDebug, DebugLevel } from 'src/general/debug';
import type { CustomerStoreCart } from 'src/model/cart';
import { CustomerDataSource } from 'src/data/CustomerDataSource';

const isLoading = ref(false);
const error = ref<string | null>(null);
const authStore = useAuthStore();
const cart = ref<CustomerStoreCart | null>(null);


const props = defineProps<{
    storeId?: string;
}>();

const fetchCart = () => {
    try {
        isLoading.value = true;
        if (authStore.isAuthenticated && authStore.isCustomer && props.storeId) {
            CustomerDataSource.GetCurrentCustomerCarts(props.storeId)
                .then((storeCart) => {
                    cart.value = storeCart?.carts[0] || null;
                    LEPDebug.log(`[Cart Page]: Cart fetched successfully for store ID: ${props.storeId}`, DebugLevel.info);
                })
                .catch((error) => {
                    cart.value = null;
                    LEPDebug.log(`Failed to fetch customer carts for store ID ${props.storeId}: ${error instanceof Error ? error.message : 'Unknown error'}`, DebugLevel.error);
                })
                .finally(() => {
                    isLoading.value = false;
                });
        } else {
            cart.value = null;
            isLoading.value = false;
            LEPDebug.log('No cart found for the current user or store ID is missing', DebugLevel.warn);
        }
    } catch (error) {
        console.error('Error fetching customer carts:', error);
        //LEPMain.ShowError('Failed to fetch customer carts');
        LEPDebug.log(`Failed to fetch customer carts: ${error instanceof Error ? error.message : 'Unknown error'}`, DebugLevel.error);
    }
}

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

onMounted(() => {
    fetchCart();
});

</script>

<template>
    <div class="flex flex-center">
        <div class="flex flex-left" style="width: 60%;">
            <q-title class="text-h6 q-ma-md">Your shopping cart at {{ cart?.storeName }}</q-title>
        </div>
        <div class="flex flex-center">
            <div class="q-pa-md cart-box border-primary5" v-if="cart">
                <div v-for="(product, pIndex) in cart?.products" :key="pIndex"
                    class="row q-pb-xs q-mb-md justify-between items-center cart-product">
                    <q-img :src="getImageUrl(product.product?.imageUrl)" alt="Store Image"
                        class="q-ma-0 border-primary2 q-pr-md"
                        style="width: 100px; height: 60px; margin: 0; padding: 0;" fit="contain" />
                    <div class="col row justify-between items-center q-ml-md">
                        <span class="text-grey-8 text-left text-weight-medium">
                            {{ product.product?.name }}
                        </span>

                        <span class="text-grey-8 text-right">
                            {{ product.quantity }} X ${{ product.product?.price ?? 0 }} =
                            <strong class="text-primary8">${{ (product.quantity * (product.product?.price ??
                                0)).toFixed(2) }}</strong>
                        </span>
                    </div>
                </div>
                <span class="text-grey-8">The price and availability of items listed above are subject to change. The
                    Cart
                    is a
                    temporary place to store a list of your items and reflects each item's most recent price.</span>
            </div>
            <span v-else>No items in cart.</span>
        </div>
    </div>
</template>

<style scoped>
.cart-box {
    position: relative;
    display: inline-block;
    width: 60%;
    border-width: 4px;
    border-style: solid;
    border-radius: 20px;
}

.cart-product {
    margin: 10px;
    padding: 10px;
    width: 100%;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border-bottom: #ccc 1px solid;
}

.cart-product:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
    border-color: #bbb;
    background: linear-gradient(to bottom, #ffffff, #f9f9f9);
}

.cart-subtotal-box {
    position: relative;
    display: inline-block;
    width: 30%;
    border-width: 4px;
    border-style: solid;
    border-radius: 20px;
    padding: 20px;
    margin-left: 20px;
    vertical-align: top;
}
</style>