// src/services/api.ts

import { apiClient } from './api'
import type { ApiCallReponse } from "./apiTypes";
import type { Store } from 'src/model/store'; // Adjust the import path as necessary
import type { Merchant } from 'src/model/merchant';

const merchantService = {

    GetMerchantInfo(userId: string): Promise<ApiCallReponse<Merchant>> {
        try {
            return apiClient.GET<Merchant>(`/merchants/${userId}/info`)
                .then((response) => {
                    if (response.error) {
                        console.error('Error fetching customer carts:', response.error.message);
                        return Promise.reject(new Error(response.error.message));
                    }
                    return response;
                });
        } catch (ex) {
            return Promise.reject(new Error('An error occurred while fetching merchant infor'));
        }
    },

    // Fetch stores for a specific merchant
    // Mthod: GET
    // URL: /merchant/{merchantID}/stores
    GetMerchantStores(merchantID: string): Promise<ApiCallReponse<Store[]>> {
        try {
            return apiClient.GET<Store[]>(`/merchants/${merchantID}/stores`)
            .then((response) => {
                if (response.error) {
                    console.error('Error fetching merchant stores:', response.error.message);
                    return Promise.reject(new Error(response.error.message));
                }
                return response;
            });
        } catch (ex) {
            return Promise.reject(new Error('An error occurred while fetching merchant stores'));
        }
    }
};

export { merchantService }
