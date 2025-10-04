<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { Store } from 'src/model/store';
import { StoreDataSource } from 'src/data/StoreDataSource';
import { useRoute } from 'vue-router';
import StoreExploreProducts from './StoreExploreProducts.vue';
import { LEPDebug, DebugLevel } from 'src/general/debug';
import StoreCustomerCart from './StoreCustomerCart.vue';
import StoreCheckOut from './StoreCheckOut.vue';
import StoreContact from './StoreContact.vue';

const enum StoreView {
    Shopping = 'Shopping',
    Cart = 'Cart',
    CheckOut = 'CheckOut',
    Contact = 'Contact'
}

const isLoading = ref(false);
const error = ref<string | null>(null);
const route = useRoute();
const store = ref<Store>();
const currentView = ref<StoreView>(StoreView.Shopping);

onMounted(async () => {
    try {
        isLoading.value = true;
        const urlName = route.params.url_name;
        const result = await StoreDataSource.GetStoreByUrlName(urlName as string);
        store.value = result ?? undefined;
        if (!store.value) {
            LEPDebug.log('[Store Page]: Store not found', DebugLevel.warn);
            return;
        }
        else {
            LEPDebug.log(`[Store Page]: Store fetched successfully: ${store.value.name}, (ID: ${store.value.id})`, DebugLevel.info);
        }
        LEPDebug.log(`[Store Page]: Current view set to ${currentView.value}`, DebugLevel.trace);
        error.value = null;
    } catch (err) {
        error.value = err instanceof Error ? err.message : 'Failed to load users';
    } finally {
        isLoading.value = false;
    }
});

</script>

<template>
    <div class="q-ma-none column" style="width: 100%; height: 92vh; display: flex;">
        <q-toolbar class="bg-secondary3 q-pb-none text-white">
            <q-icon name="store" size="2rem" class=" q-mb-none" />
            <q-toolbar-title class=" q-mb-none">
                <span class="text-h6 q-ml-md  q-mb-none">Welcome to {{ store?.name }} </span>
            </q-toolbar-title>
            <q-btn flat label="Shopping"
                :class="'q-ml-md q-mb-none ' + (currentView === StoreView.Shopping ? 'text-primary8 bg-white' : '')"
                @click="currentView = StoreView.Shopping;" />
            <q-btn flat label="Cart" :class="'q-ml-md q-mb-none ' + (currentView === StoreView.Cart ? 'text-primary8' : '')"
                @click="currentView = StoreView.Cart;" />
            <q-btn flat label="Check Out"
                :class="'q-ml-md q-mb-none ' + (currentView === StoreView.CheckOut ? 'text-primary8' : '')"
                @click="currentView = StoreView.CheckOut;" />
            <q-btn flat label="Contact Us"
                :class="'q-ml-md q-mb-none ' + (currentView === StoreView.Contact ? 'text-primary8' : '')"
                @click="currentView = StoreView.Contact;" />
        </q-toolbar>
        <q-scroll-area class="col q-pa-none">
            <div class="q-ma-none column" style="width: 100%;">
                <StoreExploreProducts v-if="store && currentView === StoreView.Shopping" :storeId="store?.id" />
                <StoreCustomerCart v-if="store && currentView === StoreView.Cart" :storeId="store?.id" />
                <StoreCheckOut v-if="store && currentView === StoreView.CheckOut" :storeId="store?.id" />
                <StoreContact v-if="store && currentView === StoreView.Contact" :storeId="store?.id" />
            </div>
        </q-scroll-area>

    </div>
</template>

<style scoped></style>