<script setup lang="ts">
import { useAuthStore } from 'src/stores/auth';
import UserInfo from 'src/components/user/UserInfo.vue';
import CustomerCartsBadge from 'src/components/customer/CustomerCartsBadge.vue';

const authStore = useAuthStore();

</script>

<template>
    <q-header reveal elevated style="height: 8vh" class="bg-primary6 text-white">
        <q-toolbar class="q-px-md">
            <div class="text-h3 text-white">BOOZE</div>

            <q-icon v-if="authStore.isMerchant" name="store" class="cursor-pointer text-orange" size="4rem" />

            <!-- Navigation Links Placeholder -->
            <div class="q-gutter-sm row items-center no-wrap q-ml-md text-white">
                <a href="#" class="hover:underline text-white">home</a>
                <a href="#" class="hover:underline text-white">stores</a>
                <a href="#" class="hover:underline text-white">about</a>
            </div>


            <q-space />

            <!-- User Menu -->
            <CustomerCartsBadge />
            <UserInfo />
        </q-toolbar>
    </q-header>
</template>