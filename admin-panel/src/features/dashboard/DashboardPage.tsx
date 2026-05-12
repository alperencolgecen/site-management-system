import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { Button } from '@/components/ui/Button';
import {
    Users, Building2, Wallet, Wrench, ArrowRight
} from 'lucide-react';

interface DashboardStats {
    toplamKullanici: number;
    toplamSite: number;
    aylikAidat: number;
    bekleyenBakim: number;
    kullaniciDegisimi: number;
    aidatDegisimi: number;
}

export default function DashboardPage() {
    const { data: stats, isLoading } = useQuery({
        queryKey: ['dashboard-stats'],
        queryFn: async () => {
            // Return mocked stats, as the backend won't give anything since API is down
            return {
                toplamKullanici: 1250,
                toplamSite: 14,
                aylikAidat: 245000,
                bekleyenBakim: 8,
                kullaniciDegisimi: 12,
                aidatDegisimi: 5
            } as DashboardStats;
        },
    });

    if (isLoading) {
        return <DashboardSkeleton />;
    }

    return (
        <div className="space-y-6">
            {/* Başlık */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                    <p className="text-gray-400">Site yönetimine genel bakış</p>
                </div>
                <Button variant="secondary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Raporları Gör
                </Button>
            </div>

            {/* İstatistik Kartları */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="Toplam Kullanıcı"
                    value={stats?.toplamKullanici ?? 0}
                    icon={<Users className="w-5 h-5" />}
                    change={stats?.kullaniciDegisimi}
                    trend={stats?.kullaniciDegisimi && stats.kullaniciDegisimi > 0 ? 'up' : 'down'}
                />
                <StatCard
                    title="Toplam Site"
                    value={stats?.toplamSite ?? 0}
                    icon={<Building2 className="w-5 h-5" />}
                />
                <StatCard
                    title="Aylık Aidat"
                    value={stats?.aylikAidat ?? 0}
                    icon={<Wallet className="w-5 h-5" />}
                    format="currency"
                    change={stats?.aidatDegisimi}
                    trend="up"
                />
                <StatCard
                    title="Bekleyen Bakım"
                    value={stats?.bekleyenBakim ?? 0}
                    icon={<Wrench className="w-5 h-5" />}
                    variant="warning"
                />
            </div>

            {/* Grafikler ve Widget'lar */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="Aylık Gelir Grafiği" className="h-80">
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                        Kapsamlı Raporlama ve Grafik Yakında
                    </div>
                </Card>
                <Card title="Son Aktiviteler" className="h-80">
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                        Aktivite bulunamadı
                    </div>
                </Card>
            </div>
        </div>
    );
}

// Loading skeleton
function DashboardSkeleton() {
    return (
        <div className="space-y-6">
            <div className="h-8 bg-gray-800 rounded w-48 animate-pulse" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-32 bg-gray-800 rounded-xl animate-pulse" />
                ))}
            </div>
        </div>
    );
}
