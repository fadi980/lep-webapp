import type { ApiCallReponse } from "./apiTypes";
import { apiClient } from './api'
import type { CartProduct, CustomerCart, CustomerStoreCart } from "src/model/cart";

const customerService = {
    GetCustomrCarts(customerID: string, storeID: string): Promise<ApiCallReponse<CustomerCart>> {
        try {
            return apiClient.GET<CustomerCart>(`/customers/${customerID}/carts/${storeID}`)
                .then((response) => {
                    if (response.error) {
                        console.error('Error fetching customer carts:', response.error.message);
                        return Promise.reject(new Error(response.error.message));
                    }
                    return response;
                });
        } catch (ex) {
            return Promise.reject(new Error('An error occurred while fetching customer stores'));
        }
    },

    UpdateCustomerCart(customerID: string, storeID: string, cart: CartProduct): Promise<ApiCallReponse<CustomerCart>> {
        try {
            return apiClient.POST<CustomerCart, CartProduct & { storeId: string }>(`/customers/${customerID}/carts`, { ...cart, storeId: storeID })
                .then((response) => {
                    if (response.error) {
                        console.error('Error updating customer cart:', response.error.message);
                        return Promise.reject(new Error(response.error.message));
                    }
                    return response;
                });
        } catch (ex) {
            return Promise.reject(new Error('An error occurred while updating customer cart'));
        }
    },

    DeleteCustomerStoreCart(customerID: string, storeID: string): Promise<ApiCallReponse<void>> {
        try {
            return apiClient.DELETE<void>(`/customers/${customerID}/carts/${storeID}`)
                .then((response) => {
                    if (response.error) {
                        console.error('Error deleting customer store cart:', response.error.message);
                        return Promise.reject(new Error(response.error.message));
                    }
                    return response;
                });
        } catch (ex) {
            return Promise.reject(new Error('An error occurred while deleting customer store cart'));
        }
    }
}

export { customerService }