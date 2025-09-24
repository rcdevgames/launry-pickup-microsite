// API Service: Konfigurasi axios dan fungsi-fungsi umum untuk HTTP requests
// Fitur: Base URL, interceptors, error handling, reusable functions
import axios from 'axios';

// Konfigurasi base URL (bisa diubah sesuai environment)
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Membuat instance axios dengan konfigurasi default
const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000, // 10 detik timeout
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor untuk menambahkan token atau logging
api.interceptors.request.use(
    (config) => {
        // Logging untuk development
        if (import.meta.env.DEV) {
            console.log('API Request:', config.method?.toUpperCase(), config.url);
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor untuk handling error global
api.interceptors.response.use(
    (response) => {
        // Logging untuk development
        if (import.meta.env.DEV) {
            console.log('API Response:', response.status, response.config.url);
        }
        return response;
    },
    (error) => {
        if (import.meta.env.DEV) {
            console.error('API Error:', error.response?.status, error.config?.url, error.message);
        }

        return Promise.reject(error);
    }
);

// Generic API functions
export const apiService = {
    // GET request
    async get(endpoint, params = {}) {
        try {
            const response = await api.get(endpoint, { params });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Terjadi kesalahan saat mengambil data');
        }
    },

    // POST request
    async post(endpoint, data = {}) {
        try {
            const response = await api.post(endpoint, data);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Terjadi kesalahan saat mengirim data');
        }
    }
};

export default api;