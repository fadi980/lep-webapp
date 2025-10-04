<template>
    <q-layout class="flex flex-center bg">
        <q-card class="q-pa-md shadow-2 bg-opacity07 " style="width: 400px; max-width: 90vw;">
            <q-card-section class="flex flex-center">
                <q-img src="../assets/welcome4.png" class="q-mb-md"
                    style="width: 100px; height: 100px; object-fit: contain;" />
            </q-card-section>
            <q-card-section>
                <q-form @submit.prevent="handleLogin" class="q-gutter-md">
                    <q-input filled v-model="email" label="Email" lazy-rules class="text-h5"
                        :rules="[val => !!val || 'Email is required', isValidEmail]">
                        <template v-slot:prepend>
                            <q-icon name="mail" />
                        </template>
                    </q-input>

                    <q-input filled type="password" v-model="password" label="Password" lazy-rules class="text-h5   
                    "
                        :rules="[val => !!val || 'Password is required']">
                        <template v-slot:prepend>
                            <q-icon name="lock" />
                        </template>
                    </q-input>

                    <div class="row justify-between items-center ">
                        <q-checkbox v-model="rememberMe" label="Remember me" />
                        <router-link to="/forgot-password" class="text-primary">Forgot password?</router-link>
                    </div>

                    <div>
                        <q-btn label="Login" type="submit" color="primary" class="full-width scale1-1" size="lg"
                            :loading="loading" />
                    </div>
                </q-form>
            </q-card-section>

            <q-card-section class="text-center q-pt-none">
                <div class="text-caption">
                    Don't have an account?
                    <router-link to="/register" class="text-primary">Sign up</router-link>
                </div>
            </q-card-section>
            <q-card-section class="text-center q-pt-none">
                <div class="text-caption">
                    Back to guest
                    <router-link to="/" class="text-primary">page</router-link>
                </div>
            </q-card-section>
        </q-card>
    </q-layout>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { useQuasar } from 'quasar';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth'; // Adjust the import path as necessary
import api from '../services/apiAuth';

export default defineComponent({
    name: 'LoginPage',
    setup() {
        const $q = useQuasar();
        const router = useRouter();

        const email = ref<string>('');
        const password = ref<string>('');
        const rememberMe = ref<boolean>(false);
        const loading = ref<boolean>(false);
        const logError = ref<string>('');

        const isValidEmail = (val: string): boolean | string => {
            console.log('Validating email:', val);
            const emailPattern = /^(?=[a-zA-Z0-9@._%+-]{6,254}$)[a-zA-Z0-9._%+-]{1,64}@(?:[a-zA-Z0-9-]{1,63}\.){1,8}[a-zA-Z]{2,63}$/;
            return emailPattern.test(val) || 'Invalid email';
        };

        const NotifyClick = () => {
            $q.notify({
                color: 'negative',
                message: 'This is a notification',
                icon: 'error',
                //closeBtn: true,
                classes: 'notify',
            })
        }

        const  handleLogin = async (): Promise<void> => {
            loading.value = true;
            await api.login(email.value, password.value)
                .then(async (response) => {
                    loading.value = false;
                    if (response.status === 200) {
                        $q.notify({
                            color: 'positive',
                            message: 'Login successful',
                            icon: 'check_circle'
                        });
                        const authStore = useAuthStore();
                        await authStore.setUser({ user: response?.data?.user ? response.data.user : null, token: '' }).then(() => {
                            void router.push('/');    
                        });
                        // setTimeout(() => {
                        //     void router.push('/');    
                        // }, 1000);
                        //void router.push('/');    
                    }
                    else {
                        $q.notify({
                            color: 'negative',
                            message: 'Login failed',
                            icon: 'error',
                            //position: 'center'
                            classes: "text-h4"
                        });
                    }
                })
                .catch((error) => {
                    loading.value = false;
                    $q.notify({
                        color: 'negative',
                        message: error.message || 'Login failed',
                        icon: 'error'
                    });
                });
        }

        return {
            email,
            password,
            rememberMe,
            loading,
            isValidEmail,
            handleLogin,
            error: null as string | null,
            NotifyClick
        };
    }
});
</script>

<style scoped>
.q-card {
    border-radius: 18px;
    font-size: large;
}

.bg {
    background-image: url('../assets/bg-login.jpg');
    background-repeat: round;
}

.bg-opacity07 {
    background-color: rgba(255, 240, 240, 0.9);
}

.bg-opacity07:hover {
    background-color: rgba(255, 240, 240, 1);
}

.user-box {
    position: relative;
    background-color: rgba(255, 255, 255, 0.7);
}
</style>