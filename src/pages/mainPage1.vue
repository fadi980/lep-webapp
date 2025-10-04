<template>
    <div class="q-ma-none column" style="width: 100%; height: 92vh; display: flex;">
        <!--<q-toolbar class="bg-secondary3 text-white">
            <q-avatar>
                <img src="https://cdn.quasar.dev/logo-v2/svg/logo-mono-white.svg">
            </q-avatar>
            <q-toolbar-title>
                Customer Main Page
            </q-toolbar-title>
        </q-toolbar>-->
        <q-scroll-area class="col q-pa-none">
            <CustomerMainPage v-if="!authStore.isAuthenticated || authStore.isCustomer" />
            <MerchantMainPage v-if="authStore.isMerchant" />
        </q-scroll-area>
    </div>
</template>

<script setup lang="ts">
import { useAuthStore } from 'src/stores/auth';
import CustomerMainPage from 'src/pages/customer/main.vue'
import MerchantMainPage from 'src/pages/merchant/main.vue'

const authStore = useAuthStore();

console.log('User role:', authStore.user?.role);
</script>
