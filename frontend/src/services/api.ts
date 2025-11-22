import axios from 'axios';

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image_url: string;
    category?: string;
}

const apiClient = axios.create({
    baseURL: 'http://localhost:8000',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Don't retry refresh endpoint itself to avoid infinite loops
        if (originalRequest.url?.includes('/auth/refresh') || originalRequest.url?.includes('/auth/login')) {
            return Promise.reject(error);
        }

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                await apiClient.post('/auth/refresh');
                return apiClient(originalRequest);
            } catch (refreshError) {
                // Refresh failed, user needs to login again
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);

export const api = {
    get: (...args: Parameters<typeof apiClient.get>) => apiClient.get(...args),
    post: (...args: Parameters<typeof apiClient.post>) => apiClient.post(...args),
    put: (...args: Parameters<typeof apiClient.put>) => apiClient.put(...args),
    delete: (...args: Parameters<typeof apiClient.delete>) => apiClient.delete(...args),
    getProducts: async (): Promise<Product[]> => {
        const response = await apiClient.get('/products');
        return response.data;
    },
    createPaymentIntent: async (amount: number): Promise<{ client_secret: string; payment_intent_id: string }> => {
        const response = await apiClient.post('/payment/create-intent', { amount });
        return response.data;
    },
    getPaymentStatus: async (paymentIntentId: string): Promise<{ payment_intent_id: string; status: string; amount: number }> => {
        const response = await apiClient.get(`/payment/status/${paymentIntentId}`);
        return response.data;
    }
};

export default apiClient;
