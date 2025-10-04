import type { CustomerCart, CustomerStoreCart, CartProduct } from 'src/model/cart';
import { customerService } from 'src/services/CustomerService';
import { useAuthStore } from 'src/stores/auth';

const CustomerDataSource = {
    async GetCurrentCustomerCarts(storeid: string | undefined): Promise<CustomerCart | null> {
        const authStore = useAuthStore();
        if (!authStore.currentUser) {
            console.error('No current user found');
            return null;
        }
        else if (authStore.currentUser.id) {
            console.log('Fetching carts for user ID:', authStore.currentUser.id);
            const result = (await customerService.GetCustomrCarts(authStore.currentUser?.id || '0', storeid ?? '0'));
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

    async UpdateCustomerCart(storeID: string, cartProduct: CartProduct): Promise<CustomerCart | null> {
        const authStore = useAuthStore();
        if (!authStore.currentUser) {
            console.error('No current user found');
            return null;
        }
        else if (authStore.currentUser.id) {
            console.log('Updating cart for user ID:', authStore.currentUser.id);
            const result = (await customerService.UpdateCustomerCart(authStore.currentUser?.id || '0', storeID, cartProduct));
            if (result.error) {
                console.error('Error updating customer cart:', result.error.message);
                return null;
            }
            else {
                console.log('Updated customer cart successfully:', result.data);
                return result.data;
            }
        }
        else {
            console.error('Current user ID is not available');
            return null;
        }
    },

    async DeleteCustomerStoreCart(storeID: string): Promise<void> {
        const authStore = useAuthStore();
        if (!authStore.currentUser) {
            console.error('No current user found');
            return;
        }
        else if (authStore.currentUser.id) {
            console.log('Deleting store cart for user ID:', authStore.currentUser.id);
            const result = (await customerService.DeleteCustomerStoreCart(authStore.currentUser?.id || '0', storeID));
            if (result.error) {
                console.error('Error deleting customer store cart:', result.error.message);
            }
            else {
                console.log('Deleted customer store cart successfully');
            }
        }
        else {
            console.error('Current user ID is not available');
        }
    },
}

export { CustomerDataSource };