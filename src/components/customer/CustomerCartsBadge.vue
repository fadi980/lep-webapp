<script setup lang="ts">
import { CustomerDataSource } from 'src/data/CustomerDataSource';
import type { CustomerCart } from 'src/model/cart';
import { ref, onMounted, watch } from 'vue';
import { useAuthStore } from 'src/stores/auth';
import { LEPDebug, DebugLevel } from 'src/general/debug';


const cart = ref<CustomerCart | null>(null);
const authStore = useAuthStore();
const thumbStyle = {
    right: '4px',
    borderRadius: '5px',
    backgroundColor: '#027be3',
    width: '5px',
}
const fetchCart = () => {
    try {
        if (authStore.cart) {
            cart.value = authStore.cart;  //await CustomerDataSource.GetCurrentCustomerCarts();
            LEPDebug.log(`Cart fetched successfully with ${cart.value?.carts?.length} items`, DebugLevel.info);
        } else {
            cart.value = null
            LEPDebug.log('No cart found for the current user', DebugLevel.warn);
        }
    } catch (error) {
        console.error('Error fetching customer carts:', error);
        //LEPMain.ShowError('Failed to fetch customer carts');
        LEPDebug.log(`Failed to fetch customer carts: ${error instanceof Error ? error.message : 'Unknown error'}`, DebugLevel.error);
    }
}

onMounted(() => {
    fetchCart();
});

watch(
    () => authStore.cart,
    (newCart) => {
        fetchCart();
    },
    { immediate: true } // Optional: Run immediately
);

const DeleteCustomerStoreCart = async (storeId: string) => {
    try {
        await CustomerDataSource.DeleteCustomerStoreCart(storeId)
            .then(async () => {
                LEPDebug.log(`Store cart with ID ${storeId} deleted successfully`, DebugLevel.info);
                await authStore.fetchCustomerCart()
                    .then(() => {
                        LEPDebug.log('Cart refreshed after deletion', DebugLevel.trace);
                    })
                    .catch((error) => {
                        LEPDebug.log(`Failed to refresh cart after deletion: ${error instanceof Error ? error.message : 'Unknown error'}`, DebugLevel.error);
                    });
            })
            .catch((error) => {
                LEPDebug.log(`Failed to delete store cart: ${error instanceof Error ? error.message : 'Unknown error'}`, DebugLevel.error);
            });
    } catch (error) {
        LEPDebug.log(`Failed to delete store cart: ${error instanceof Error ? error.message : 'Unknown error'}`, DebugLevel.error);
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

</script>

<template>
    <div class="cart">
        <q-icon name="shopping_cart" color="white" size="24px" class="q-mx-xs" />
        <q-badge v-if="cart && cart.carts && cart.carts.length > 0" color="red" floating>{{ cart.carts.length
        }}</q-badge>
        <div class="border-primary5 cart-details " v-if="cart && cart.carts && cart.carts.length > 0">
            <q-scroll-area style="height: 250px; max-width: 600px;" :thumb-style="thumbStyle">
                <div class="border-primary1 cart-store" v-for="(storeCart, index) in cart.carts" :key="index">
                    <div class="row q-pb-xs justify-between items-center bg-primary1 cart-store-header row q-pa-none">
                        <div class="col row justify-between items-center q-ml-md">
                            <span><b>{{ storeCart.storeName }}</b></span>
                            <span>:{{ ' $' + storeCart.totalPrice.toFixed(2) }}</span>
                            <q-space />
                            <q-btn icon="shopping_cart_checkout" class="color-primary7 " flat style="width: 20px;">
                                <q-tooltip class="bg-secondary1 text-body2 text-grey-9 shadow-4">
                                    Go to check out
                                </q-tooltip>
                            </q-btn>
                            <q-btn icon="delete" class="color-lep-tangelo6" style="width: 20px;" flat
                                @click="DeleteCustomerStoreCart(storeCart.storeId)">
                                <q-tooltip class="bg-red-1 text-body2 text-grey-9 shadow-4">
                                    Remove store cart
                                </q-tooltip>
                            </q-btn>
                        </div>
                    </div>
                    <div class="q-pa-md">
                        <div v-for="(product, pIndex) in storeCart.products" :key="pIndex"
                            class="row q-pb-xs justify-between items-center">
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
                    </div>
                </div>
            </q-scroll-area>
        </div>
    </div>
</template>

<style scoped>
@import 'src/css/colors.scss';

.cart {
    position: relative;
    padding: 0;
    background-color: transparent !important;
    border-radius: px;
    font-size: 14px;
    color: #333;
    cursor: pointer;
}

.cart:hover .cart-details {
    max-height: 800px;
    /* Set to a large enough value to fit content */
    opacity: 1;
    /* Fade in */
}

.cart-details {
    display: block;
    position: absolute;
    width: 25vw;
    top: 80%;
    right: 0%;
    background-color: #fff;
    /* Gradient for 3D effect */
    border-radius: 8px;
    border-width: 3px !important;
    padding: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    max-height: 0;
    /* Start with max-height: 0 */
    opacity: 0;
    /* Start with opacity: 0 */
    overflow: hidden;
    /* Hide content when max-height is 0 */
    transition: max-height 0.5s ease-out, opacity 0.5s ease-out;
}

.cart-store {
    list-style-type: none;
    padding: 0;
    margin-top: 4px;
    margin-right: 10px;
    border-radius: 8px;
    background-color: #f5f5f5 !important;
}

.cart-store-header {
    margin: 0;
    width: 100%;
    height: 40px;
    border: 2px solid #eee;
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
    text-align: center;
}

.cart-details li {
    margin: 4px 0;
    padding: 4px;

}
</style>

//background: linear-gradient(to bottom, #ffffff, #e9e9e9);