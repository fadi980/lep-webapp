<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from 'src/stores/auth';
import type { Store } from 'src/model/store';
import { StoreDataSource } from 'src/data/StoreDataSource';
import { LEPDebug, DebugLevel } from 'src/general/debug';
import { MerchantDataSource } from 'src/data/MerchantDataSource';

const authStore = useAuthStore();
const stores = ref<Store[]>([]);
const isLoading = ref(false);
const error = ref<string | null>(null);

const fetchStores = async () => {
    try {
        isLoading.value = true;
        const result = await MerchantDataSource.GetCurrentMerchantStores();
        stores.value = result ?? [];
        error.value = null;
    } catch (err) {
        error.value = err instanceof Error ? err.message : 'Failed to load users';
    } finally {
        isLoading.value = false;
    }
};

onMounted(async () => {
    await fetchStores();
});
</script>

<template>
    Merchant Dashboard
    {{ authStore.merchant?.name }} - {{ authStore.merchant?.businessName }} - {{ '[' + authStore.merchant?.id + ']' }}
    <div class="q-pa-md row rounded-borders" style="justify-content: center;">
        <div v-for="store in stores" :key="store.id" class="border-radius q-ma-md" width="250px">
            <router-link :to="'/store/' + store.url_name" class="card-link">
                <q-card class="my-card" bordered clickable onclick="navigate('#/store/' + store.url_name)">
                    <img src='../../assets/img/stores/store-avatar.png' alt="Store Image" class="q-ma-0"
                        style="width: 250px; height: 150px;">
                    <q-card-section class="text-h6 text-center">
                        {{ store.name }}
                    </q-card-section>
                    <q-card-section class="text-grey-6 text-left q-pa-none q-pl-xs" style="height: 20px;">
                        {{ store.State }}, {{ store.City }}
                    </q-card-section>
                </q-card>
            </router-link>
        </div>
    </div>
</template>

<style scoped>
.my-card {
    width: 100%;
    max-width: 350px;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.my-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

.card-link {
    text-decoration: none;
    /* Removes underline from the link */
    color: inherit;
    /* Inherits the color from the parent */
}
</style>