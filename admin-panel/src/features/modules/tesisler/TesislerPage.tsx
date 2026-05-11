import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Building, MapPin, Clock, Users, Thermometer, Wifi, Car, Dumbbell, Waves, Coffee } from 'lucide-react';

export default function TesislerPage() {
  const [search, setSearch] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTesis, setSelectedTesis] = useState<any>(null);

  const tesisData = [
    { id: 1, ad: 'Yüzme Havuzu', tip: 'Spor', site: 'Güneş Sitesi', kapasite: 50, durum: 'Açık', sicaklik: 28, ozellikler: ['Wi-Fi', 'Duş', 'Giyinme Odası'], acilis: '06:00', kapanis: '22:00', ucret: 'Ücretsiz' },
    { id: 2, ad: 'Spor Salonu', tip: 'Fitness', site: 'Güneş Sitesi', kapasite: 30, durum: 'Açık', sicaklik: 22, ozellikler: ['Wi-Fi', 'Duş', 'Klima'], acilis: '06:00', kapanis: '23:00', ucret: 'Ücretsiz' },
    { id: 3, ad: 'Sauna', tip: 'Spa', site: 'Deniz Sitesi', kapasite: 10, durum: 'Bakımda', sicaklik: 85, ozellikler: ['Buhar Odası', 'Dinlenme Alanı'], acilis: '12:00', kapanis: '20:00', ucret: '50₺/saat' },
    { id: 4, ad: 'Tenis Kortu', tip: 'Spor', site: 'Güneş Sitesi', kapasite: 4, durum: 'Açık', sicaklik: '-', ozellikler: ['Aydınlatma', 'Duş'], acilis: '07:00', kapanis: '21:00', ucret: '100₺/saat' },
    { id: 5, ad: 'Kapalı Havuz', tip: 'Spor', site: 'Orman Sitesi', kapasite: 25, durum: 'Açık', sicaklik: 30, ozellikler: ['Jakuzi', 'Çocuk Havuzu'], acilis: '08:00', kapanis: '20:00', ucret: 'Ücretsiz' },
    { id: 6, ad: 'Pilates Stüdyosu', tip: 'Fitness', site: 'Ege Park', kapasite: 15, durum: 'Açık', sicaklik: 23, ozellikler: ['Yoga Matları', 'Müzik Sistemi'], acilis: '07:00', kapanis: '21:00', ucret: '75₺/saat' },
    { id: 7, ad: 'Kafe & Restoran', tip: 'Sosyal', site: 'Yıldız Residence', kapasite: 80, durum: 'Açık', sicaklik: '-', ozellikler: ['Wi-Fi', 'TV', 'Otopark'], acilis: '08:00', kapanis: '23:00', ucret: 'Ücretli' },
    { id: 8, ad: 'Otopark', tip: 'Altyapı', site: 'Deniz Sitesi', kapasite: 120, durum: 'Açık', sicaklik: '-', ozellikler: ['7/24 Güvenlik', 'Kamera'], acilis: '00:00', kapanis: '24:00', ucret: 'Ücretsiz' },
  ];

  const filteredData = tesisData.filter(t => {
    const matchesSearch = t.ad.toLowerCase().includes(search.toLowerCase()) || t.site.toLowerCase().includes(search.toLowerCase());
    const matchesTip = !tipFilter || t.tip === tipFilter;
    const matchesDurum = !durumFilter || t.durum === durumFilter;
    return matchesSearch && matchesTip && matchesDurum;
  });

  const stats = {
    toplam: tesisData.length,
    spor: tesisData.filter(t => t.tip === 'Spor').length,
    fitness: tesisData.filter(t => t.tip === 'Fitness').length,
    sosyal: tesisData.filter(t => t.tip === 'Sosyal').length,
    acik: tesisData.filter(t => t.durum === 'Açık').length,
  };

  const tipler = [...new Set(tesisData.map(t => t.tip))];

  const getTipIcon = (tip: string) => {
    switch (tip) {
      case 'Spor': return <Dumbbell className="w-5 h-5 text-blue-400" />;
      case 'Fitness': return <Dumbbell className="w-5 h-5 text-green-400" />;
      case 'Spa': return <Waves className="w-5 h-5 text-cyan-400" />;
      case 'Sosyal': return <Coffee className="w-5 h-5 text-amber-400" />;
      case 'Altyapı': return <Car className="w-5 h-5 text-gray-400" />;
      default: return <Building className="w-5 h-5 text-gray-400" />;
    }
  };

  const getDurumColor = (d: string) => {
    switch (d) {
      case 'Açık': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Bakımda': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Kapalı': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const columns = [
    { key: 'tesis', title: 'Tesis' },
    { key: 'site', title: 'Site' },
    { key: 'kapasite', title: 'Kapasite' },
    { key: 'calisma', title: 'Çalışma Saatleri' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(t => ({
    tesis: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
          {getTipIcon(t.tip)}
        </div>
        <div>
          <div className="font-medium text-white">{t.ad}</div>
          <div className="text-sm text-gray-500">{t.tip}</div>
        </div>
      </div>
    ),
    site: (
      <div className="flex items-center gap-1">
        <MapPin className="w-3 h-3 text-gray-500" />
        <span className="text-gray-400">{t.site}</span>
      </div>
    ),
    kapasite: (
      <div className="flex items-center gap-1">
        <Users className="w-3 h-3 text-gray-500" />
        <span className="text-gray-400">{t.kapasite} kişi</span>
      </div>
    ),
    calisma: (
      <div className="text-sm">
        <div className="text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {t.acilis} - {t.kapanis}</div>
        <div className="text-gray-500 text-xs">{t.ucret}</div>
      </div>
    ),
    durum: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDurumColor(t.durum)}`}>
        {t.durum}
      </span>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedTesis(t); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-red-400">
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Tesis Yönetimi</h1>
          <p className="text-gray-400 mt-1">Site tesislerini ve altyapıyı yönetin</p>
        </div>
        <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Yeni Tesis</Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
          <div className="text-3xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Tesis</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-3xl font-bold text-blue-400">{stats.spor}</div>
          <div className="text-sm text-gray-400">Spor Tesisleri</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-3xl font-bold text-green-400">{stats.fitness}</div>
          <div className="text-sm text-gray-400">Fitness</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-3xl font-bold text-amber-400">{stats.sosyal}</div>
          <div className="text-sm text-gray-400">Sosyal Alanlar</div>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border-emerald-500/30">
          <div className="text-3xl font-bold text-emerald-400">{stats.acik}</div>
          <div className="text-sm text-gray-400">Açık</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Tesis veya site ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={tipFilter} onChange={(e) => setTipFilter(e.target.value)} options={[{ value: '', label: 'Tüm Tipler' }, ...tipler.map(t => ({ value: t, label: t }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, { value: 'Açık', label: 'Açık' }, { value: 'Bakımda', label: 'Bakımda' }, { value: 'Kapalı', label: 'Kapalı' }]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Tesis Detayı" size="lg">
        {selectedTesis && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
                {getTipIcon(selectedTesis.tip)}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedTesis.ad}</h3>
                <p className="text-gray-400">{selectedTesis.site}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kapasite</div><div className="font-medium text-white">{selectedTesis.kapasite} kişi</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Çalışma Saatleri</div><div className="font-medium text-white">{selectedTesis.acilis} - {selectedTesis.kapanis}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Ücret</div><div className="font-medium text-white">{selectedTesis.ucret}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Sıcaklık</div><div className="font-medium text-white">{selectedTesis.sicaklik !== '-' ? `${selectedTesis.sicaklik}°C` : '-'}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Özellikler</div>
              <div className="flex flex-wrap gap-2">
                {selectedTesis.ozellikler.map((ozellik: string, i: number) => (
                  <span key={i} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-700/50 text-gray-300">
                    {ozellik}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
