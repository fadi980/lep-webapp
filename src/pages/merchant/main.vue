<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { LEPDebug, DebugLevel } from 'src/general/debug';
import MerchantDashboard from 'src/components/merchant/MerchantDashboard.vue';

const enum StoreView {
    Stores = 'Stores',
    Cart = 'Cart',
    CheckOut = 'CheckOut',
    Contact = 'Contact'
}

const isLoading = ref(false);
const error = ref<string | null>(null);
const route = useRoute();
const currentView = ref<StoreView>(StoreView.Stores);

</script>
<template>
    <div class="q-ma-none column" style="width: 100%; height: 92vh; display: flex;">
        <q-toolbar class="bg-secondary3 q-pb-none text-white">
            <q-icon name="store" size="2rem" class=" q-mb-none" />
            <q-toolbar-title class=" q-mb-none">
                <span class="text-h6 q-ml-md  q-mb-none">Welcome to [Merchant Business Name] </span>
            </q-toolbar-title>
            <q-btn flat label="Stores"
                :class="'q-ml-md q-mb-none ' + (currentView === StoreView.Stores ? 'text-primary8 bg-white' : '')"
                @click="currentView = StoreView.Stores;" />
            <q-btn flat label="Cart"
                :class="'q-ml-md q-mb-none ' + (currentView === StoreView.Cart ? 'text-primary8' : '')"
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
                <h1>Merchant Main Page</h1>
                <MerchantDashboard />
            </div>
        </q-scroll-area>
    </div>
</template>