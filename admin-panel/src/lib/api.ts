import axios, { AxiosError } from 'axios';
import type { AxiosInstance } from 'axios';
import { useToast } from '@/hooks/useToast';

// API instance oluştur
const api: AxiosInstance = axios.create({
    baseURL: '/api',  // Vite proxy /api → https://localhost:5001
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000,  // 30 saniye timeout
});

// Request interceptor - JWT token ekle
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor - Hata yönetimi
api.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiErrorResponse>) => {
        const { showToast } = useToast.getState();

        if (error.response) {
            const status = error.response.status;
            const message = error.response.data?.message || 'Bir hata oluştu';

            switch (status) {
                case 401:
                    showToast('Oturum süreniz doldu. Lütfen tekrar giriş yapın.', 'error');
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                    break;
                case 403:
                    showToast('Bu işlem için yetkiniz yok.', 'error');
                    break;
                case 404:
                    showToast('İstenen kayıt bulunamadı.', 'error');
                    break;
                case 422:
                    showToast('Girdiğiniz bilgilerde hata var.', 'error');
                    break;
                case 500:
                    showToast('Sunucu hatası oluştu. Lütfen daha sonra tekrar deneyin.', 'error');
                    break;
                default:
                    showToast(message, 'error');
            }
        } else if (error.request) {
            showToast('Sunucuya ulaşılamıyor. İnternet bağlantınızı kontrol edin.', 'error');
        }

        return Promise.reject(error);
    }
);

export interface ApiErrorResponse {
    success: false;
    message: string;
    errors?: string[];
}

export interface ApiSuccessResponse<T> {
    success: true;
    data: T;
    message?: string;
}

export default api;
