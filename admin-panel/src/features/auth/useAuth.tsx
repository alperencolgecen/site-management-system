import { useState, useEffect, createContext, useContext } from 'react';
import api from '@/lib/api';

interface User {
    id: number;
    ad: string;
    soyad: string;
    email: string;
    rol: string;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Sayfa yüklendiğinde token kontrolü
        const fetchUser = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    const response = await api.get('/v1/Auth/profil');
                    if (response.data?.success) {
                        const { id, isim, eposta, roller } = response.data.data;
                        const ad = isim?.split(' ')[0] || '';
                        const soyad = isim?.split(' ').slice(1).join(' ') || '';
                        setUser({ id: Number(id), ad, soyad, email: eposta, rol: roller?.[0] || 'kullanici' });
                    } else {
                        localStorage.removeItem('token');
                    }
                } catch (error) {
                    localStorage.removeItem('token');
                }
            }
            setIsLoading(false);
        };
        fetchUser();
    }, []);

    const login = async (email: string, password: string) => {
        const response = await api.post('/v1/Auth/login', { eposta: email, sifre: password });
        if (response.data?.success || response.data?.accessToken) {
            const token = response.data.accessToken || response.data.data?.accessToken;
            const kullanici = response.data.kullanici || response.data.data?.kullanici;
            localStorage.setItem('token', token);
            setUser({ 
                id: kullanici?.id || 1, 
                ad: kullanici?.ad || 'Admin', 
                soyad: kullanici?.soyad || 'Kullanici', 
                email, 
                rol: 'admin' 
            });
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        window.location.href = '/login';
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};
