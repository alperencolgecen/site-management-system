import { create } from 'zustand';

interface ToastStore {
    showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export const useToast = create<ToastStore>(() => ({
    showToast: (message, type) => {
        console.log(`[TOAST ${type.toUpperCase()}]: ${message}`);
    }
}));
