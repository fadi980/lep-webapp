<script setup lang="ts">
import { useAuthStore } from 'src/stores/auth';
import CustomerMainPage from 'src/pages/customer/main.vue'
import MerchantMainPage from 'src/pages/merchant/main.vue'

const authStore = useAuthStore();

console.log('User role:', authStore.user?.role);
</script>

<template>
        <q-page-sticky position="top" class="bg-blue-6">
            <q-toolbar class="bg-secondary4 text-white absolute-top">
                <q-avatar>
                    <img src="https://cdn.quasar.dev/logo-v2/svg/logo-mono-white.svg">
                </q-avatar>
                <q-toolbar-title>
                    Customer Main Page
                </q-toolbar-title>
            </q-toolbar>
        </q-page-sticky>
        <div class="q-mt-md bg-green-2 q-ma-none" style="width: 100%; height: 100vh;">
            test
            <br />
        </div>
</template>