import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Globe, MapPin, Users, Building, Mountain, Sun, Cloud, Thermometer, Camera, Hotel } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function SehirlerPage() {
  const [search, setSearch] = useState('');
  const [ulkeFilter, setUlkeFilter] = useState('');
  const [bolgeFilter, setBolgeFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSehir, setSelectedSehir] = useState<any>(null);

  // Coğrafya odaklı dünya şehirleri verileri
  const sehirData = [
    { id: 1, ad: 'İstanbul', ulke: 'Türkiye', plaka: '34', bolge: 'Marmara', nufus: 15600000, yuzolcum: 5461, iklim: 'Akdeniz', kurulusYili: '660', rakim: 39, turistikYerler: ['Ayasofya', 'Topkapı Sarayı', 'Galata Kulesi', 'Kapalıçarşı'], ekonomi: 'Turizm, Ticaret, Sanayi', dil: 'Türkçe', paraBirimi: 'TRY', zamanDilimi: 'UTC+3', durum: 'Aktif' },
    { id: 2, ad: 'Ankara', ulke: 'Türkiye', plaka: '06', bolge: 'İç Anadolu', nufus: 5800000, yuzolcum: 2516, iklim: 'Karasal', kurulusYili: 'MÖ 2000', rakim: 938, turistikYerler: ['Anıtkabir', 'Kocatepe Camii', 'Ankara Kalesi', 'Müze'], ekonomi: 'Yönetim, Eğitim, Savunma', dil: 'Türkçe', paraBirimi: 'TRY', zamanDilimi: 'UTC+3', durum: 'Aktif' },
    { id: 3, ad: 'İzmir', ulke: 'Türkiye', plaka: '35', bolge: 'Ege', nufus: 4400000, yuzolcum: 892, iklim: 'Akdeniz', kurulusYili: 'MÖ 3000', rakim: 25, turistikYerler: ['Efes Antik Kenti', 'Kordon', 'Saat Kulesi', 'Smyrna'], ekonomi: 'Liman, Ticaret, Tarım', dil: 'Türkçe', paraBirimi: 'TRY', zamanDilimi: 'UTC+3', durum: 'Aktif' },
    { id: 4, ad: 'New York', ulke: 'Amerika Birleşik Devletleri', plaka: 'NY', bolge: 'Doğu Yakası', nufus: 8400000, yuzolcum: 1214, iklim: 'Ilıman Okyanusal', kurulusYili: '1624', rakim: 10, turistikYerler: ['Statue of Liberty', 'Times Square', 'Central Park', 'Empire State'], ekonomi: 'Finans, Medya, Teknoloji', dil: 'İngilizce', paraBirimi: 'USD', zamanDilimi: 'UTC-5', durum: 'Aktif' },
    { id: 5, ad: 'Paris', ulke: 'Fransa', plaka: '75', bolge: 'Île-de-France', nufus: 2200000, yuzolcum: 105, iklim: 'Okyanusal', kurulusYili: 'MÖ 250', rakim: 35, turistikYerler: ['Eyfel Kulesi', 'Louvre Müzesi', 'Notre-Dame', 'Champs-Élysées'], ekonomi: 'Turizm, Moda, Finans', dil: 'Fransızca', paraBirimi: 'EUR', zamanDilimi: 'UTC+1', durum: 'Aktif' },
    { id: 6, ad: 'Berlin', ulke: 'Almanya', plaka: 'B', bolge: 'Berlin', nufus: 3700000, yuzolcum: 892, iklim: 'Kıtasal', kurulusYili: '1237', rakim: 34, turistikYerler: ['Brandenburg Kapısı', 'Reichstag', 'Berlin Duvarı', 'Museum Island'], ekonomi: 'Teknoloji, Sanat, Yönetim', dil: 'Almanca', paraBirimi: 'EUR', zamanDilimi: 'UTC+1', durum: 'Aktif' },
    { id: 7, ad: 'Tokyo', ulke: 'Japonya', plaka: '13', bolge: 'Kanto', nufus: 14000000, yuzolcum: 2194, iklim: 'Nemli Subtropik', kurulusYili: '1457', rakim: 40, turistikYerler: ['Tokyo Kulesi', 'Senso-ji Tapınağı', 'İmparatorluk Sarayı', 'Shibuya'], ekonomi: 'Teknoloji, Finans, Otomotiv', dil: 'Japonca', paraBirimi: 'JPY', zamanDilimi: 'UTC+9', durum: 'Aktif' },
    { id: 8, ad: 'Londra', ulke: 'İngiltere', plaka: 'LDN', bolge: 'Greater London', nufus: 9500000, yuzolcum: 1572, iklim: 'Ilıman Okyanusal', kurulusYili: 'MÖ 43', rakim: 11, turistikYerler: ['Big Ben', 'Tower Bridge', 'Buckingham Palace', 'British Museum'], ekonomi: 'Finans, Turizm, Teknoloji', dil: 'İngilizce', paraBirimi: 'GBP', zamanDilimi: 'UTC+0', durum: 'Aktif' },
    { id: 9, ad: 'Dubai', ulke: 'Birleşik Arap Emirlikleri', plaka: 'DXB', bolge: 'Dubai', nufus: 3400000, yuzolcum: 1588, iklim: 'Çöl', kurulusYili: '1833', rakim: 16, turistikYerler: ['Burj Khalifa', 'Dubai Mall', 'Palm Jumeirah', 'Dubai Marina'], ekonomi: 'Turizm, Ticaret, Petrol', dil: 'Arapça', paraBirimi: 'AED', zamanDilimi: 'UTC+4', durum: 'Aktif' },
    { id: 10, ad: 'Sydney', ulke: 'Avustralya', plaka: 'SYD', bolge: 'New South Wales', nufus: 5300000, yuzolcum: 12368, iklim: 'Ilıman Okyanusal', kurulusYili: '1788', rakim: 3, turistikYerler: ['Sydney Opera House', 'Harbour Bridge', 'Bondi Beach', 'Darling Harbour'], ekonomi: 'Finans, Turizm, Teknoloji', dil: 'İngilizce', paraBirimi: 'AUD', zamanDilimi: 'UTC+10', durum: 'Aktif' },
  ];

  const filteredData = sehirData.filter(s => {
    const matchesSearch = s.ad.toLowerCase().includes(search.toLowerCase()) ||
                         s.ulke.toLowerCase().includes(search.toLowerCase());
    const matchesUlke = !ulkeFilter || s.ulke === ulkeFilter;
    const matchesBolge = !bolgeFilter || s.bolge === bolgeFilter;
    return matchesSearch && matchesUlke && matchesBolge;
  });

  const stats = {
    toplamSehir: sehirData.length,
    toplamNufus: sehirData.reduce((acc, s) => acc + s.nufus, 0),
    farkliUlke: [...new Set(sehirData.map(s => s.ulke))].length,
    aktifSehir: sehirData.filter(s => s.durum === 'Aktif').length,
  };

  const ulkeler = [...new Set(sehirData.map(s => s.ulke))];
  const bolgeler = [...new Set(sehirData.map(s => s.bolge))];

  const getIklimIcon = (iklim: string) => {
    switch (iklim) {
      case 'Akdeniz': return <Sun className="w-4 h-4 text-yellow-400" />;
      case 'Karasal': return <Thermometer className="w-4 h-4 text-orange-400" />;
      case 'Ilıman Okyanusal': return <Cloud className="w-4 h-4 text-blue-400" />;
      case 'Çöl': return <Mountain className="w-4 h-4 text-red-400" />;
      default: return <Globe className="w-4 h-4 text-gray-400" />;
    }
  };

  const getUlkeColor = (ulke: string) => {
    const colors: { [key: string]: string } = {
      'Türkiye': 'bg-red-500/20 text-red-400 border-red-500/30',
      'Amerika Birleşik Devletleri': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Fransa': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Almanya': 'bg-gray-500/20 text-gray-400 border-gray-500/30',
      'Japonya': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
      'İngiltere': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Birleşik Arap Emirlikleri': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      'Avustralya': 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    };
    return colors[ulke] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  const columns = [
    { key: 'sehir', title: 'Şehir' },
    { key: 'konum', title: 'Konum' },
    { key: 'nufus', title: 'Nüfus' },
    { key: 'iklim', title: 'İklim' },
    { key: 'ekonomi', title: 'Ekonomi' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(s => ({
    sehir: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
          {s.plaka}
        </div>
        <div>
          <div className="font-medium text-white">{s.ad}</div>
          <div className="text-sm text-gray-500">Kuruluş: {s.kurulusYili}</div>
        </div>
      </div>
    ),
    konum: (
      <div>
        <div className="font-medium text-white">{s.ulke}</div>
        <div className="text-sm text-gray-500">{s.bolge} • {s.rakim}m</div>
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border mt-1 ${getUlkeColor(s.ulke)}`}>
          {s.plaka}
        </span>
      </div>
    ),
    nufus: (
      <div>
        <div className="font-semibold text-white">{(s.nufus / 1000000).toFixed(1)}M</div>
        <div className="text-sm text-gray-500">{s.yuzolcum.toLocaleString('tr-TR')} km²</div>
        <div className="text-xs text-gray-400">{(s.nufus / s.yuzolcum).toFixed(0)} /km²</div>
      </div>
    ),
    iklim: (
      <div className="flex items-center gap-2">
        {getIklimIcon(s.iklim)}
        <span className="text-sm text-gray-300">{s.iklim}</span>
      </div>
    ),
    ekonomi: (
      <div className="text-sm">
        <div className="text-gray-300">{s.ekonomi}</div>
        <div className="text-xs text-gray-500">{s.dil} • {s.paraBirimi}</div>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedSehir(s); setIsModalOpen(true); }}>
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
        title="Şehir Yönetimi"
        subtitle="Küresel şehirleri ve coğrafik özelliklerini tek bakışta yönetin — şehir ağını oluşturun."
        accentColor="#00F5FF"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<MapPin className="w-4 h-4" />}>
              Konum Analizi
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni Şehir
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamSehir}</div>
          <div className="text-sm text-gray-400">Toplam Şehir</div>
          <div className="text-lg font-semibold text-blue-400 mt-1">{stats.farkliUlke} ülke</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-white">{(stats.toplamNufus / 1000000).toFixed(0)}M</div>
          <div className="text-sm text-gray-400">Toplam Nüfus</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.aktifSehir}</div>
          <div className="text-sm text-gray-400">Aktif Şehir</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.toplamSehir}</div>
          <div className="text-sm text-gray-400">Bölge</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Şehir veya ülke ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={ulkeFilter} onChange={(e) => setUlkeFilter(e.target.value)} options={[{ value: '', label: 'Tüm Ülkeler' }, ...ulkeler.map(u => ({ value: u, label: u }))]} className="w-40" />
            <Select value={bolgeFilter} onChange={(e) => setBolgeFilter(e.target.value)} options={[{ value: '', label: 'Tüm Bölgeler' }, ...bolgeler.map(b => ({ value: b, label: b }))]} className="w-40" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Şehir Detayı" size="lg">
        {selectedSehir && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                {selectedSehir.plaka}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedSehir.ad}</h3>
                <p className="text-gray-400">{selectedSehir.ulke} • {selectedSehir.bolge}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Nüfus</div><div className="font-medium text-white">{(selectedSehir.nufus / 1000000).toFixed(1)}M</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Yüzölçüm</div><div className="font-medium text-white">{selectedSehir.yuzolcum.toLocaleString('tr-TR')} km²</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Rakım</div><div className="font-medium text-white">{selectedSehir.rakim}m</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kuruluş</div><div className="font-medium text-white">{selectedSehir.kurulusYili}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">İklim</div><div className="font-medium text-white">{selectedSehir.iklim}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Dil</div><div className="font-medium text-white">{selectedSehir.dil}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Para Birimi</div><div className="font-medium text-white">{selectedSehir.paraBirimi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Zaman Dilimi</div><div className="font-medium text-white">{selectedSehir.zamanDilimi}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ekonomi</div>
              <div className="text-white">{selectedSehir.ekonomi}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Turistik Yerler</div>
              <div className="flex flex-wrap gap-2">
                {selectedSehir.turistikYerler.map((yer: string, index: number) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Camera className="w-3 h-3 mr-1" />
                    {yer}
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
