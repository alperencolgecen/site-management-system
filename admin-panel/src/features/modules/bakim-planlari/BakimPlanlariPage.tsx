import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, CalendarClock, CircleDot, CircleCheck, AlarmClock, Calendar, Wrench, Users, AlertTriangle, CheckCircle, Clock, TrendingUp, Building, Tool, Zap, Droplets, Flame, Trees, Shield } from 'lucide-react';

export default function BakimPlanlariPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [oncelikFilter, setOncelikFilter] = useState('');
  const [sorumluFilter, setSorumluFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi bakım planı verileri
  const bakimPlanData = [
    { id: 1, baslik: 'Asansör aylık kontrol', varlik: 'Asansör #1-4', periyot: 'Aylık', sonrakiTarih: '2025-06-05', sorumlu: 'Teknik Servis', oncelik: 'Yüksek', durum: 'Planlı', maliyet: 2500, sure: 4, aciklama: 'Asansörlerin periyodik bakım ve kontrol işlemleri', sonTarih: '2025-05-05', tekrar: '2025-06-05' },
    { id: 2, baslik: 'Yangın hidrant testi', varlik: 'Site geneli', periyot: '6 Ay', sonrakiTarih: '2025-07-12', sorumlu: 'Güvenlik', oncelik: 'Yüksek', durum: 'Planlı', maliyet: 3500, sure: 8, aciklama: 'Yangın söndürme sistemlerinin test ve kontrolü', sonTarih: '2025-01-12', tekrar: '2025-07-12' },
    { id: 3, baslik: 'Havuz su analizi', varlik: 'Olimpik Havuz', periyot: 'Haftalık', sonrakiTarih: '2025-05-14', sorumlu: 'Havuz Ltd.', oncelik: 'Orta', durum: 'Tamamlandı', maliyet: 800, sure: 2, aciklama: 'Havuz su kalitesi ve kimyasal analiz', sonTarih: '2025-05-07', tekrar: '2025-05-14' },
    { id: 4, baslik: 'Jeneratör yükleme testi', varlik: 'JEN-01', periyot: 'Aylık', sonrakiTarih: '2025-05-20', sorumlu: 'Teknik', oncelik: 'Yüksek', durum: 'Gecikmiş', maliyet: 1200, sure: 3, aciklama: 'Jeneratörün acil durum testi ve bakımı', sonTarih: '2025-04-20', tekrar: '2025-05-20' },
    { id: 5, baslik: 'Peysaj budama', varlik: 'Park alanı', periyot: 'Sezonluk', sonrakiTarih: '2025-06-01', sorumlu: 'Yeşil Peyzaj', oncelik: 'Düşük', durum: 'Planlı', maliyet: 5000, sure: 16, aciklama: 'Bahçe ve peyzaj bakım çalışmaları', sonTarih: '2024-12-01', tekrar: '2025-06-01' },
    { id: 6, baslik: 'Klima bakımı', varlik: 'Ortak alanlar', periyot: '3 Ay', sonrakiTarih: '2025-08-15', sorumlu: 'HVAC Servis', oncelik: 'Orta', durum: 'Planlı', maliyet: 4500, sure: 12, aciklama: 'Merkezi ısıtma ve soğutma sistemleri bakımı', sonTarih: '2025-05-15', tekrar: '2025-08-15' },
    { id: 7, baslik: 'Çatı kontrolü', varlik: 'Binalar', periyot: 'Yıllık', sonrakiTarih: '2025-09-01', sorumlu: 'İnşaat', oncelik: 'Orta', durum: 'Planlı', maliyet: 8000, sure: 24, aciklama: 'Çatı ve oluk temizliği, kontrol ve onarım', sonTarih: '2024-09-01', tekrar: '2025-09-01' },
    { id: 8, baslik: 'Kamera sistem bakımı', varlik: 'Güvenlik kameraları', periyot: 'Aylık', sonrakiTarih: '2025-05-25', sorumlu: 'Güvenlik', oncelik: 'Yüksek', durum: 'Planlı', maliyet: 1500, sure: 4, aciklama: 'Güvenlik kamera sistemlerinin bakım ve testi', sonTarih: '2025-04-25', tekrar: '2025-05-25' },
  ];

  // Filtreleme
  const filteredData = bakimPlanData.filter(plan => {
    const matchesSearch = plan.baslik.toLowerCase().includes(search.toLowerCase()) ||
                         plan.varlik.toLowerCase().includes(search.toLowerCase()) ||
                         plan.sorumlu.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || plan.durum === durumFilter;
    const matchesOncelik = !oncelikFilter || plan.oncelik === oncelikFilter;
    const matchesSorumlu = !sorumluFilter || plan.sorumlu === sorumluFilter;
    return matchesSearch && matchesDurum && matchesOncelik && matchesSorumlu;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamPlan: bakimPlanData.length,
    planli: bakimPlanData.filter(p => p.durum === 'Planlı').length,
    tamamlandi: bakimPlanData.filter(p => p.durum === 'Tamamlandı').length,
    gecikmis: bakimPlanData.filter(p => p.durum === 'Gecikmiş').length,
    yuksekOncelik: bakimPlanData.filter(p => p.oncelik === 'Yüksek').length,
    toplamMaliyet: bakimPlanData.reduce((acc, p) => acc + p.maliyet, 0),
    ortalamaSure: Math.round(bakimPlanData.reduce((acc, p) => acc + p.sure, 0) / bakimPlanData.length),
    aylik: bakimPlanData.filter(p => p.periyot === 'Aylık').length,
    yillik: bakimPlanData.filter(p => p.periyot === 'Yıllık').length,
    haftalik: bakimPlanData.filter(p => p.periyot === 'Haftalık').length,
  };

  const durumlar = [...new Set(bakimPlanData.map(p => p.durum))];
  const oncelikler = [...new Set(bakimPlanData.map(p => p.oncelik))];
  const sorumlular = [...new Set(bakimPlanData.map(p => p.sorumlu))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'baslik', title: 'Plan' },
    { key: 'varlik', title: 'Varlık' },
    { key: 'periyot', title: 'Periyot' },
    { key: 'sonrakiTarih', title: 'Sonraki' },
    { key: 'sorumlu', title: 'Sorumlu' },
    { key: 'oncelik', title: 'Öncelik' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(plan => ({
    ...plan,
    baslik: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
          <Wrench className="w-4 h-4 text-indigo-400" />
        </div>
        <div>
          <div className="font-medium text-white">{plan.baslik}</div>
          <div className="text-xs text-gray-500">{plan.aciklama}</div>
        </div>
      </div>
    ),
    varlik: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-slate-500/20 flex items-center justify-center">
          <Building className="w-4 h-4 text-slate-400" />
        </div>
        <span className="text-white">{plan.varlik}</span>
      </div>
    ),
    periyot: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <span className="text-white">{plan.periyot}</span>
      </div>
    ),
    sonrakiTarih: (
      <div className={`text-sm flex items-center gap-2 ${
        new Date(plan.sonrakiTarih) < new Date() ? 'text-red-400' :
        new Date(plan.sonrakiTarih) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) ? 'text-amber-400' :
        'text-green-400'
      }`}>
        <CalendarClock className="w-4 h-4" />
        {plan.sonrakiTarih}
      </div>
    ),
    sorumlu: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
          <Users className="w-4 h-4 text-blue-400" />
        </div>
        <span className="text-white">{plan.sorumlu}</span>
      </div>
    ),
    oncelik: (
      <Badge 
        variant={
          plan.oncelik === 'Yüksek' ? 'error' :
          plan.oncelik === 'Orta' ? 'warning' :
          'success'
        }
        className={
          plan.oncelik === 'Yüksek' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          plan.oncelik === 'Orta' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-green-500/20 text-green-400 border-green-500/30'
        }
      >
        {plan.oncelik === 'Yüksek' ? <AlertTriangle className="w-3 h-3 mr-1" /> :
         plan.oncelik === 'Orta' ? <Clock className="w-3 h-3 mr-1" /> :
         <CheckCircle className="w-3 h-3 mr-1" />}
        {plan.oncelik}
      </Badge>
    ),
    durum: (
      <Badge 
        variant={
          plan.durum === 'Tamamlandı' ? 'success' :
          plan.durum === 'Planlı' ? 'info' :
          'error'
        }
        className={
          plan.durum === 'Tamamlandı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          plan.durum === 'Planlı' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
          'bg-red-500/20 text-red-400 border-red-500/30'
        }
      >
        {plan.durum === 'Tamamlandı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         plan.durum === 'Planlı' ? <CircleDot className="w-3 h-3 mr-1" /> :
         <AlarmClock className="w-3 h-3 mr-1" />}
        {plan.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedPlan(plan); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-green-400">
          <CheckCircle className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      {/* Başlık */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <CalendarClock className="w-6 h-6 text-indigo-400" />
            Bakım Planları
          </h1>
          <p className="text-gray-400 mt-1">Bakım planları ve periyodik bakım takibi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Plan
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
              <CalendarClock className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-indigo-400">{stats.toplamPlan}</div>
              <div className="text-sm text-gray-400">Toplam Plan</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm bakım planları</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <CircleDot className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.planli}</div>
              <div className="text-sm text-gray-400">Planlı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Bekleyen işler</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.tamamlandi}</div>
              <div className="text-sm text-gray-400">Tamamlandı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Bitirilenler</div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <AlarmClock className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.gecikmis}</div>
              <div className="text-sm text-gray-400">Gecikmiş</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Acil işler</div>
        </Card>
      </div>

      {/* Durum Dağılımı ve Öncelik İstatistikleri */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Durum Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><CircleDot className="w-4 h-4" />Planlı</span>
                <span className="text-blue-400">{stats.planli} plan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.planli / stats.toplamPlan) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><CheckCircle className="w-4 h-4" />Tamamlandı</span>
                <span className="text-green-400">{stats.tamamlandi} plan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.tamamlandi / stats.toplamPlan) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><AlarmClock className="w-4 h-4" />Gecikmiş</span>
                <span className="text-red-400">{stats.gecikmis} plan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-500 to-rose-500 rounded-full" style={{ width: `${(stats.gecikmis / stats.toplamPlan) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Öncelik Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><AlertTriangle className="w-4 h-4" />Yüksek</span>
                <span className="text-red-400">{stats.yuksekOncelik} plan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full" style={{ width: `${(stats.yuksekOncelik / stats.toplamPlan) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Clock className="w-4 h-4" />Orta</span>
                <span className="text-amber-400">{bakimPlanData.filter(p => p.oncelik === 'Orta').length} plan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" style={{ width: `${(bakimPlanData.filter(p => p.oncelik === 'Orta').length / stats.toplamPlan) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><CheckCircle className="w-4 h-4" />Düşük</span>
                <span className="text-green-400">{bakimPlanData.filter(p => p.oncelik === 'Düşük').length} plan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(bakimPlanData.filter(p => p.oncelik === 'Düşük').length / stats.toplamPlan) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Tablo ve Filtreler */}
      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Plan, varlık veya sorumlu ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Durum"
              value={durumFilter}
              onChange={(e) => setDurumFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Durumlar' },
                ...durumlar.map(d => ({ value: d, label: d }))
              ]}
              className="w-40"
            />
            <Select
              label="Öncelik"
              value={oncelikFilter}
              onChange={(e) => setOncelikFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Öncelikler' },
                ...oncelikler.map(o => ({ value: o, label: o }))
              ]}
              className="w-40"
            />
            <Select
              label="Sorumlu"
              value={sorumluFilter}
              onChange={(e) => setSorumluFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Sorumlular' },
                ...sorumlular.map(s => ({ value: s, label: s }))
              ]}
              className="w-40"
            />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>
              Filtrele
            </Button>
          </div>
        </div>

        <Table columns={columns} data={tableData} />

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-800">
          <div className="text-sm text-gray-500">
            Toplam {filteredData.length} kayıttan {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredData.length)} arası gösteriliyor
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>
              Önceki
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <Button key={page} variant={currentPage === page ? 'primary' : 'secondary'} size="sm" onClick={() => setCurrentPage(page)}>
                {page}
              </Button>
            ))}
            <Button variant="secondary" size="sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>
              Sonraki
            </Button>
          </div>
        </div>
      </Card>

      {/* Detay Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Bakım Planı Detayı" size="md">
        {selectedPlan && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedPlan.baslik}</h3>
                <p className="text-gray-400">{selectedPlan.varlik} • {selectedPlan.periyot}</p>
              </div>
              <Badge 
                variant={
                  selectedPlan.durum === 'Tamamlandı' ? 'success' :
                  selectedPlan.durum === 'Planlı' ? 'info' :
                  'error'
                }
                className="px-3 py-1"
              >
                {selectedPlan.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Varlık</div>
                <div className="font-medium text-white mt-1">{selectedPlan.varlik}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Periyot</div>
                <div className="font-medium text-white mt-1">{selectedPlan.periyot}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Sorumlu</div>
                <div className="font-medium text-white mt-1">{selectedPlan.sorumlu}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Öncelik</div>
                <div className="font-medium text-white mt-1">{selectedPlan.oncelik}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Maliyet</div>
                <div className="font-medium text-white mt-1">{selectedPlan.maliyet.toLocaleString('tr-TR')} ₺</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Süre</div>
                <div className="font-medium text-white mt-1">{selectedPlan.sure} saat</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Son Tarih</div>
                <div className="font-medium text-white mt-1">{selectedPlan.sonTarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Sonraki Tarih</div>
                <div className="font-medium text-white mt-1">{selectedPlan.sonrakiTarih}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedPlan.aciklama}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<CalendarClock className="w-4 h-4" />}>Yeniden Planla</Button>
              <Button variant="primary" leftIcon={<CheckCircle className="w-4 h-4" />}>Tamamla</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
