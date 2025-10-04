import type { ApiCallReponse } from "./apiTypes";
import { apiClient } from './api'
import type { Store } from 'src/model/store';
import type { Product, ProductCategory } from "src/model/product";

const storeService = {
    GetAllStores(): Promise<ApiCallReponse<Store[]>> {
        try {
            return apiClient.GET<Store[]>(`/stores`)
                .then((response) => {
                    if (response.error) {
                        console.error('Error fetching customer stores:', response.error.message);
                        return Promise.reject(new Error(response.error.message));
                    }
                    return response;
                });
        } catch (ex) {
            return Promise.reject(new Error('An error occurred while fetching customer stores'));
        }
    },
    GetByUrlName(url_name : string): Promise<ApiCallReponse<Store>> {
        try {
            return apiClient.GET<Store>(`/stores/url/${url_name}`)
                .then((response) => {
                    if (response.error) {
                        console.error('Error fetching customer stores:', response.error.message);
                        return Promise.reject(new Error(response.error.message));
                    }
                    return response;
                });
        } catch (ex) {
            return Promise.reject(new Error('An error occurred while fetching customer stores'));
        }
    },

    GetProductsByStoreId(storeId: string, categoryId: string, subcategoryId: string): Promise<ApiCallReponse<Product[]>> {
        try {
            return apiClient.GET<Product[]>(`/stores/${storeId}/products/bycat/${categoryId}/${subcategoryId}`)
                .then((response) => {
                    if (response.error) {
                        console.error('Error fetching products for store:', response.error.message);
                        return Promise.reject(new Error(response.error.message));
                    }
                    return response;
                });
        } catch (ex) {
            return Promise.reject(new Error('An error occurred while fetching products for store'));
        }
    },

    GetProductCategoriesByStoreId(storeId: string): Promise<ApiCallReponse<ProductCategory[]>> {
        try {
            return apiClient.GET<ProductCategory[]>(`/stores/${storeId}/products/categories`)
                .then((response) => {
                    if (response.error) {
                        console.error('Error fetching product categories for store:', response.error.message);
                        return Promise.reject(new Error(response.error.message));
                    }
                    return response;
                });
        } catch (ex) {
            return Promise.reject(new Error('An error occurred while fetching product categories for store'));
        }
    }
};

export {storeService}