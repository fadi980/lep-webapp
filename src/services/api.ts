import axios from 'axios';
import type { AxiosError, AxiosRequestConfig } from 'axios';
import type { ApiCallReponse, ErrorResponse } from 'src/services/apiTypes';

const authToken = 'NO_AUTH';

// Common configuration
const baseConfig: AxiosRequestConfig = {
    baseURL: 'http://localhost:3333/api', // Optional but recommended
    headers: {
        'Authorization': `Bearer ${authToken}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        
    },
    timeout: 10000, // 10 seconds
};

// Create an axios instance with the base configuration
const axiosInstance = axios.create(baseConfig);

// Common error handler
const handleError = (error: AxiosError<ErrorResponse>) => {
    console.error('API request error:', error.response ? error.response.data : error.message);
    return {
        error: error.response ? error.response.data : { message: error.message },
        status: error.response ? error.response.status : 500
    };
};

const  apiClient = {
    async GET<T>(url: string, config?: AxiosRequestConfig): Promise<ApiCallReponse<T>> {
        const result: ApiCallReponse<T> = {
            data: null,
            error: null,
            status: 500
        };

        try {
            const response = await axiosInstance.get<T>(url, config);
            result.data = response.data;
            result.status = response.status;
            return result;
        } catch (error) {
            const { error: err, status } = handleError(error as AxiosError<ErrorResponse>);
            result.error = err;
            result.status = status;
            return result;
        }
    },

    // You can now easily add other methods following the same pattern
    async POST<T, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig): Promise<ApiCallReponse<T>> {
        const result: ApiCallReponse<T> = {
            data: null,
            error: null,
            status: 500
        };

        try {
            const response = await axiosInstance.post<T>(url, data, config);
            result.data = response.data;
            result.status = response.status;
            return result;
        } catch (error) {
            const { error: err, status } = handleError(error as AxiosError<ErrorResponse>);
            result.error = err;
            result.status = status;
            return result;
        }
    },

    // Similarly for PUT, PATCH, DELETE etc.
    async DELETE<T>(url: string, config?: AxiosRequestConfig): Promise<ApiCallReponse<T>> {
        const result: ApiCallReponse<T> = {
            data: null,
            error: null,
            status: 500
        };

        try {
            const response = await axiosInstance.delete<T>(url, config);
            result.data = response.data;
            result.status = response.status;
            return result;
        } catch (error) {
            const { error: err, status } = handleError(error as AxiosError<ErrorResponse>);
            result.error = err;
            result.status = status;
            return result;
        }
    }
};

export { apiClient };