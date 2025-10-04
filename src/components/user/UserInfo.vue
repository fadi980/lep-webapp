<template>
    <q-item class="q-gutter-sm items-center justify-end text-white"  dense>
        <!-- Username -->
        <q-item-section v-if="authStore.isAuthenticated" side>
            <router-link to="/profile" class="text-white text-weight-medium">
                {{ authStore.currentUser?.name }}
            </router-link>
        </q-item-section>

        <!-- Guest -->
        <q-item-section v-if="!authStore.isAuthenticated" side>
            <router-link to="/guest" class="text-white text-weight-medium">
                Guest
            </router-link>
        </q-item-section>

        <!-- Login -->
        <q-item-section v-if="!authStore.isAuthenticated" side>
            <q-btn flat color="white" label="Login" to="/login">
                <q-icon name="login" />
            </q-btn>
        </q-item-section>

        <!-- Logout -->
        <q-item-section v-if="authStore.isAuthenticated" side>
            <q-btn flat color="white" label="Logout" @click="logout">
                <q-icon name="logout" />
            </q-btn>
        </q-item-section>
    </q-item>
</template>

<script setup lang="ts">
import { useAuthStore } from 'src/stores/auth';
import { useRouter } from 'vue-router';

const router = useRouter();
const authStore = useAuthStore();

function logout() {
    // Add your logout logic here
    authStore.clearUser();
    void router.push('/');
    console.log('User logged out');
}
</script>