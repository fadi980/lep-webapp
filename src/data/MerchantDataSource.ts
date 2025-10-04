import { merchantService } from 'src/services/MerchantService';
import type { Store } from 'src/model/store';
import type { Product, ProductCategory } from 'src/model/product';
import type { Merchant } from 'src/model/merchant';
import { useAuthStore } from 'src/stores/auth';

const MerchantDataSource = {
    async GetMerchantInfo(userId: string): Promise<Merchant | null> {
        return (await merchantService.GetMerchantInfo(userId)).data;
    },
    async GetCurrentMerchantInfo(): Promise<Merchant | null> {
        const authStore = useAuthStore();
        if (!authStore.currentUser) {
            console.error('No current user found');
            return null;
        }
        else if (authStore.currentUser.id) {
            console.log('Fetching carts for user ID:', authStore.currentUser.id);
            const result = await merchantService.GetMerchantInfo(authStore.currentUser?.id);
            if (result.error) {
                console.error('Error fetching customer carts:', result.error.message);
                return null;
            }
            else {
                console.log('Fetched customer carts successfully:', result.data);
                return result.data;
            }
        }
        else {
            console.error('Current user ID is not available');
            return null;
        }
    },
    async GetMerchantStores(merchantId: string): Promise<Store[] | null> {
        return (await merchantService.GetMerchantStores(merchantId)).data;
    },
    async GetCurrentMerchantStores(): Promise<Store[] | null> {
        const authStore = useAuthStore();
        if (!authStore.currentUser) {
            console.error('No current user found');
            return null;
        }
        else if (authStore.currentUser.id && authStore.isMerchant) {
            console.log('Fetching Stores for user ID:', authStore.currentUser.id);
            const result = await merchantService.GetMerchantStores(authStore.merchant?.id || '0');
            if (result.error) {
                console.error('Error fetching customer carts:', result.error.message);
                return null;
            }
            else {
                console.log('Fetched customer carts successfully:', result.data);
                return result.data;
            }
        }
        else {
            console.error('Current user ID is not available');
            return null;
        }
    },
}

export { MerchantDataSource };