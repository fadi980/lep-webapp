// src/services/api.ts

import axios from 'axios';
import type { AxiosError } from 'axios';
import type { LoginResponse, ErrorResponse, User } from './apiTypes';
import type { ApiCallReponse } from 'src/services/apiTypes';

// Create an axios instance
const apiClient = axios.create({
    baseURL: 'http://localhost:3333/api', // Base URL of your REST API
    withCredentials: false,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
});

export default {
    // Login method
    async login(username: string, password: string): Promise<{ data: LoginResponse | null; error: ErrorResponse | null; status?: number }> {
        try {
            const response = await apiClient.post<LoginResponse>('/auth/login', { username, password });
            return { data: response.data, error: null, status: response.status };
        } catch (error) {
            const axiosError = error as AxiosError<ErrorResponse>;
            console.error('Login error:', axiosError.response ? axiosError.response.data : axiosError.message);
            return { status: axiosError.response ? axiosError.response.status : 500, data: null, error: axiosError.response ? axiosError.response.data : { message: axiosError.message } };
        }
    },

};

export { apiClient }; // Export the axios instance if needed elsewhere