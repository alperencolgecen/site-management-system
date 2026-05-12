import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Globe, MapPin, Users, Building, Flag, Phone, Calendar, TrendingUp, DollarSign, Languages } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function UlkelerPage() {
  const [search, setSearch] = useState('');
  const [bolgeFilter, setBolgeFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUlke, setSelectedUlke] = useState<any>(null);

  // Coğrafya odaklı dünya ülkeleri verileri
  const ulkeData = [
    { id: 1, ad: 'Türkiye', kod: 'TR', telefonkodu: '+90', bayrak: '🇹🇷', bolge: 'Avrasya', baskent: 'Ankara', nufus: 85000000, yuzolcum: 783562, paraBirimi: 'TRY', dil: 'Türkçe', kurulusYili: '1923', gsmKodu: '90', internetKodu: '.tr', saatFarki: 'UTC+3', ekonomi: 'Gelişmekte Olan', durum: 'Aktif' },
    { id: 2, ad: 'Amerika Birleşik Devletleri', kod: 'US', telefonkodu: '+1', bayrak: '🇺🇸', bolge: 'Kuzey Amerika', baskent: 'Washington D.C.', nufus: 331000000, yuzolcum: 9833517, paraBirimi: 'USD', dil: 'İngilizce', kurulusYili: '1776', gsmKodu: '1', internetKodu: '.us', saatFarki: 'UTC-5', ekonomi: 'Gelişmiş', durum: 'Aktif' },
    { id: 3, ad: 'Almanya', kod: 'DE', telefonkodu: '+49', bayrak: '🇩🇪', bolge: 'Avrupa', baskent: 'Berlin', nufus: 83000000, yuzolcum: 357022, paraBirimi: 'EUR', dil: 'Almanca', kurulusYili: '1990', gsmKodu: '49', internetKodu: '.de', saatFarki: 'UTC+1', ekonomi: 'Gelişmiş', durum: 'Aktif' },
    { id: 4, ad: 'Fransa', kod: 'FR', telefonkodu: '+33', bayrak: '🇫🇷', bolge: 'Avrupa', baskent: 'Paris', nufus: 67000000, yuzolcum: 643801, paraBirimi: 'EUR', dil: 'Fransızca', kurulusYili: '1792', gsmKodu: '33', internetKodu: '.fr', saatFarki: 'UTC+1', ekonomi: 'Gelişmiş', durum: 'Aktif' },
    { id: 5, ad: 'İngiltere', kod: 'GB', telefonkodu: '+44', bayrak: '🇬🇧', bolge: 'Avrupa', baskent: 'Londra', nufus: 67000000, yuzolcum: 242495, paraBirimi: 'GBP', dil: 'İngilizce', kurulusYili: '1707', gsmKodu: '44', internetKodu: '.uk', saatFarki: 'UTC+0', ekonomi: 'Gelişmiş', durum: 'Aktif' },
    { id: 6, ad: 'İtalya', kod: 'IT', telefonkodu: '+39', bayrak: '🇮🇹', bolge: 'Avrupa', baskent: 'Roma', nufus: 60000000, yuzolcum: 301340, paraBirimi: 'EUR', dil: 'İtalyanca', kurulusYili: '1946', gsmKodu: '39', internetKodu: '.it', saatFarki: 'UTC+1', ekonomi: 'Gelişmiş', durum: 'Aktif' },
    { id: 7, ad: 'İspanya', kod: 'ES', telefonkodu: '+34', bayrak: '🇪🇸', bolge: 'Avrupa', baskent: 'Madrid', nufus: 47000000, yuzolcum: 505990, paraBirimi: 'EUR', dil: 'İspanyolca', kurulusYili: '1978', gsmKodu: '34', internetKodu: '.es', saatFarki: 'UTC+1', ekonomi: 'Gelişmiş', durum: 'Aktif' },
    { id: 8, ad: 'Japonya', kod: 'JP', telefonkodu: '+81', bayrak: '🇯🇵', bolge: 'Asya', baskent: 'Tokyo', nufus: 126000000, yuzolcum: 377975, paraBirimi: 'JPY', dil: 'Japonca', kurulusYili: '660', gsmKodu: '81', internetKodu: '.jp', saatFarki: 'UTC+9', ekonomi: 'Gelişmiş', durum: 'Aktif' },
    { id: 9, ad: 'Çin', kod: 'CN', telefonkodu: '+86', bayrak: '🇨🇳', bolge: 'Asya', baskent: 'Pekin', nufus: 1400000000, yuzolcum: 9596961, paraBirimi: 'CNY', dil: 'Çince', kurulusYili: '1949', gsmKodu: '86', internetKodu: '.cn', saatFarki: 'UTC+8', ekonomi: 'Gelişmekte Olan', durum: 'Aktif' },
    { id: 10, ad: 'Hindistan', kod: 'IN', telefonkodu: '+91', bayrak: '🇮🇳', bolge: 'Asya', baskent: 'Yeni Delhi', nufus: 1380000000, yuzolcum: 3287263, paraBirimi: 'INR', dil: 'Hintçe', kurulusYili: '1947', gsmKodu: '91', internetKodu: '.in', saatFarki: 'UTC+5:30', ekonomi: 'Gelişmekte Olan', durum: 'Aktif' },
    { id: 11, ad: 'Brezilya', kod: 'BR', telefonkodu: '+55', bayrak: '🇧🇷', bolge: 'Güney Amerika', baskent: 'Brasília', nufus: 212000000, yuzolcum: 8515767, paraBirimi: 'BRL', dil: 'Portekizce', kurulusYili: '1822', gsmKodu: '55', internetKodu: '.br', saatFarki: 'UTC-3', ekonomi: 'Gelişmekte Olan', durum: 'Aktif' },
    { id: 12, ad: 'Kanada', kod: 'CA', telefonkodu: '+1', bayrak: '🇨🇦', bolge: 'Kuzey Amerika', baskent: 'Ottawa', nufus: 38000000, yuzolcum: 9984670, paraBirimi: 'CAD', dil: 'İngilizce, Fransızca', kurulusYili: '1867', gsmKodu: '1', internetKodu: '.ca', saatFarki: 'UTC-5', ekonomi: 'Gelişmiş', durum: 'Aktif' },
  ];

  const filteredData = ulkeData.filter(u => {
    const matchesSearch = u.ad.toLowerCase().includes(search.toLowerCase()) ||
                         u.baskent.toLowerCase().includes(search.toLowerCase()) ||
                         u.kod.toLowerCase().includes(search.toLowerCase());
    const matchesBolge = !bolgeFilter || u.bolge === bolgeFilter;
    const matchesDurum = !durumFilter || u.durum === durumFilter;
    return matchesSearch && matchesBolge && matchesDurum;
  });

  const stats = {
    toplamUlke: ulkeData.length,
    toplamNufus: ulkeData.reduce((acc, u) => acc + u.nufus, 0),
    farkliBolge: [...new Set(ulkeData.map(u => u.bolge))].length,
    gelismis: ulkeData.filter(u => u.ekonomi === 'Gelişmiş').length,
    gelismekte: ulkeData.filter(u => u.ekonomi === 'Gelişmekte Olan').length,
    aktifUlke: ulkeData.filter(u => u.durum === 'Aktif').length,
  };

  const bolgeler = [...new Set(ulkeData.map(u => u.bolge))];

  const getEkonomiColor = (ekonomi: string) => {
    switch (ekonomi) {
      case 'Gelişmiş': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Gelişmekte Olan': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const columns = [
    { key: 'ulke', title: 'Ülke' },
    { key: 'konum', title: 'Konum' },
    { key: 'nufus', title: 'Nüfus' },
    { key: 'ekonomi', title: 'Ekonomi' },
    { key: 'iletisim', title: 'İletişim' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(u => ({
    ulke: (
      <div className="flex items-center gap-3">
        <div className="text-2xl">{u.bayrak}</div>
        <div>
          <div className="font-medium text-white">{u.ad}</div>
          <div className="text-sm text-gray-500">{u.kod} • {u.baskent}</div>
        </div>
      </div>
    ),
    konum: (
      <div>
        <div className="font-medium text-white">{u.bolge}</div>
        <div className="text-sm text-gray-500">{u.yuzolcum.toLocaleString('tr-TR')} km²</div>
        <div className="text-xs text-gray-400">Kuruluş: {u.kurulusYili}</div>
      </div>
    ),
    nufus: (
      <div>
        <div className="font-semibold text-white">{(u.nufus / 1000000).toFixed(0)}M</div>
        <div className="text-sm text-gray-500">{(u.nufus / u.yuzolcum).toFixed(0)} /km²</div>
      </div>
    ),
    ekonomi: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getEkonomiColor(u.ekonomi)}`}>
        <TrendingUp className="w-3 h-3 mr-1" />
        {u.ekonomi}
      </span>
    ),
    iletisim: (
      <div className="text-sm">
        <div className="text-gray-400 flex items-center gap-1"><Phone className="w-3 h-3" /> +{u.gsmKodu}</div>
        <div className="text-gray-500 flex items-center gap-1"><Globe className="w-3 h-3" /> {u.internetKodu}</div>
        <div className="text-gray-500 flex items-center gap-1"><Calendar className="w-3 h-3" /> {u.saatFarki}</div>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedUlke(u); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-8">
      <ModuleHero
        title="Ülke Yönetimi"
        subtitle="Küresel ülkeleri ve coğrafik özelliklerini tek bakışta yönetin — dünya haritasını oluşturun."
        accentColor="#00F5FF"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<Globe className="w-4 h-4" />}>
              Coğrafya Raporu
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni Ülke
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamUlke}</div>
          <div className="text-sm text-gray-400">Toplam Ülke</div>
          <div className="text-lg font-semibold text-blue-400 mt-1">{stats.farkliBolge} bölge</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-white">{(stats.toplamNufus / 1000000000).toFixed(1)}B</div>
          <div className="text-sm text-gray-400">Toplam Nüfus</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.gelismis}</div>
          <div className="text-sm text-gray-400">Gelişmiş</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-blue-400">{stats.gelismekte}</div>
          <div className="text-sm text-gray-400">Gelişmekte</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.aktifUlke}</div>
          <div className="text-sm text-gray-400">Aktif</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Ülke, başkent veya kod ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={bolgeFilter} onChange={(e) => setBolgeFilter(e.target.value)} options={[{ value: '', label: 'Tüm Bölgeler' }, ...bolgeler.map(b => ({ value: b, label: b }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, { value: 'Aktif', label: 'Aktif' }]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Ülke Detayı" size="lg">
        {selectedUlke && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="text-4xl">{selectedUlke.bayrak}</div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedUlke.ad}</h3>
                <p className="text-gray-400">{selectedUlke.baskent} • {selectedUlke.bolge}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">ISO Kodu</div><div className="font-medium text-white">{selectedUlke.kod}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Nüfus</div><div className="font-medium text-white">{(selectedUlke.nufus / 1000000).toFixed(0)}M</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Yüzölçüm</div><div className="font-medium text-white">{selectedUlke.yuzolcum.toLocaleString('tr-TR')} km²</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Para Birimi</div><div className="font-medium text-white">{selectedUlke.paraBirimi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Dil</div><div className="font-medium text-white">{selectedUlke.dil}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Telefon Kodu</div><div className="font-medium text-white">{selectedUlke.telefonkodu}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">İnternet Kodu</div><div className="font-medium text-white">{selectedUlke.internetKodu}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Zaman Dilimi</div><div className="font-medium text-white">{selectedUlke.saatFarki}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ekonomik Durum</div>
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getEkonomiColor(selectedUlke.ekonomi)}`}>
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {selectedUlke.ekonomi}
                </span>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Kuruluş Tarihi</div>
              <div className="text-white">{selectedUlke.kurulusYili}</div>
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
