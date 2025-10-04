import type { User } from '../services/apiTypes'; // Adjust the import path as necessary
import { defineStore, acceptHMRUpdate } from 'pinia';
import type { CustomerCart } from 'src/model/cart'; // Adjust the import path as necessary
import { CustomerDataSource } from 'src/data/CustomerDataSource';
import type { Merchant } from 'src/model/merchant';
import { MerchantDataSource } from 'src/data/MerchantDataSource';
import { DebugLevel, LEPDebug } from 'src/general/debug';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as User | null,
        token: '' as string,
        cart: null as CustomerCart | null,
        merchant: null as Merchant | null // Define a proper type for merchant if available
    }),

    getters: {
        // 1. Basic user info getter
        currentUser: (state) => state.user,

        // 2. Check if user is authenticated
        isAuthenticated: (state) => !!state.user, // later should be replaced with token check

        // 3. User's full name (computed property)
        fullName: (state) => state.user?.name || '',

        // 4. Check for specific roles (if your app has roles)
        hasRole: (state) => (role: string) => {
            return state.user?.role?.includes(role) || false;
        },

        isAdmin: (state) => state.user?.role === 'admin',
        isMerchant: (state) => state.user?.role === 'merchant',
        isCustomer: (state) => state.user?.role === 'customer',
        isGuest: (state) => !state.user,

        // 5. Get user initials for avatars
        initials: (state) => {
            if (!state.user?.name) return '';
            return state.user.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase();
        }


    },

    actions: {
        async setUser(payload: { user: User | null; token: string }): Promise<void> {
            this.user = payload.user ? payload.user : null;
            this.token = payload.token;

            if (this.user?.role === 'customer') {
                this.merchant = null;
                try {
                    await CustomerDataSource.GetCurrentCustomerCarts('0').then((cart) => {
                        this.cart = cart;
                    }
                    ).catch((error) => {
                        this.cart = null;
                    });
                }
                catch (error) {
                    console.error('Error fetching customer carts:', error);
                }
            }
            if (this.user?.role === 'merchant') {
                this.cart = null;
                try {
                    MerchantDataSource.GetMerchantInfo(this.user.id).then((merchant) => {
                        this.merchant = merchant;
                    }).catch((error) => {
                        this.merchant = null;
                        LEPDebug.log(`Error fetching merchant info: ${error}`, DebugLevel.error);
                    });
                }
                catch (error) {
                    if (error instanceof Error) {

                        console.error('Error fetching merchant info:', error);
                        LEPDebug.log(`Error fetching merchant info: ${error.message}`, DebugLevel.error);
                    }
                }
            }
        },
        clearUser() {
            this.user = null;
            this.token = '';
            this.cart = null;
        },

        async fetchCustomerCart(): Promise<void> {
            if (this.isCustomer) {
                try {
                    const cart = await CustomerDataSource.GetCurrentCustomerCarts('0');
                    if (cart) {
                        this.cart = cart;
                    }
                    else {
                        console.warn('No cart data found for the current customer');
                        this.cart = null;
                    }

                } catch (error) {
                    console.error('Error fetching customer cart:', error);
                }
            } else {
                console.warn('User is not a customer, cannot fetch cart');
            }
        },
    },
});

export type AuthStoreReturn = ReturnType<typeof useAuthStore>;

if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useAuthStore, import.meta.hot));
}
