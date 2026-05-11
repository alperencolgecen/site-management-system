import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Home, Building, Store, Briefcase, Car, Users, MapPin, TrendingUp, Calendar, DollarSign, Square, Bed, Bath } from 'lucide-react';

export default function BirimTipleriPage() {
  const [search, setSearch] = useState('');
  const [kategoriFilter, setKategoriFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTip, setSelectedTip] = useState<any>(null);

  // Emlak ve mülk yönetimi odaklı birim tipi verileri
  const birimTipData = [
    { 
      id: 1, 
      ad: '1+1 Stüdyo', 
      kategori: 'Konut',
      aciklama: 'Tek odalı stüdyo daire',
      minMetrekare: 35,
      maxMetrekare: 55,
      minFiyat: 1500000,
      maxFiyat: 2500000,
      odaSayisi: '1',
      banyoSayisi: '1',
      balkon: 'Var',
      esyali: 'Evet/Hayır',
      durum: 'Aktif',
      ozellikler: ['Açık Mutfak', 'Balkonlu', 'Merkezi Konum'],
      hedefKitle: 'Öğrenciler, Bekarlar',
      populerlik: 85,
      kayitTarihi: '2020-01-15',
      notlar: 'Yeni nesil daireler, talep yüksek',
    },
    { 
      id: 2, 
      ad: '2+1 Daire', 
      kategori: 'Konut',
      aciklama: 'İki odalı standart daire',
      minMetrekare: 65,
      maxMetrekare: 85,
      minFiyat: 2500000,
      maxFiyat: 4000000,
      odaSayisi: '2',
      banyoSayisi: '1',
      balkon: 'Var',
      esyali: 'Evet/Hayır',
      durum: 'Aktif',
      ozellikler: ['Açık Mutfak', 'Balkonlu', 'Aileler İçin İdeal'],
      hedefKitle: 'Çiftler, Küçük Aileler',
      populerlik: 92,
      kayitTarihi: '2019-03-20',
      notlar: 'En çok talep gören tip',
    },
    { 
      id: 3, 
      ad: '3+1 Daire', 
      kategori: 'Konut',
      aciklama: 'Üç odalı geniş daire',
      minMetrekare: 95,
      maxMetrekare: 130,
      minFiyat: 4000000,
      maxFiyat: 6500000,
      odaSayisi: '3',
      banyoSayisi: '2',
      balkon: 'Var',
      esyali: 'Evet/Hayır',
      durum: 'Aktif',
      ozellikler: ['Kapalı Mutfak', 'Çift Balkon', 'Geniş Salon'],
      hedefKitle: 'Aileler, Çocuklu Aileler',
      populerlik: 88,
      kayitTarihi: '2018-06-10',
      notlar: 'Aileler için en popüler seçenek',
    },
    { 
      id: 4, 
      ad: '4+1 Daire', 
      kategori: 'Konut',
      aciklama: 'Dört odalı lüks daire',
      minMetrekare: 140,
      maxMetrekare: 200,
      minFiyat: 6500000,
      maxFiyat: 12000000,
      odaSayisi: '4',
      banyoSayisi: '2',
      balkon: 'Var',
      esyali: 'Evet/Hayır',
      durum: 'Aktif',
      ozellikler: ['Kapalı Mutfak', 'Üç Balkon', 'Master Banyo'],
      hedefKitle: 'Büyük Aileler, Yüksek Gelirli',
      populerlik: 75,
      kayitTarihi: '2017-09-15',
      notlar: 'Lüks segment, talep stabil',
    },
    { 
      id: 5, 
      ad: 'Penthouse', 
      kategori: 'Konut',
      aciklama: 'Çift katlı lüks daire',
      minMetrekare: 250,
      maxMetrekare: 400,
      minFiyat: 15000000,
      maxFiyat: 35000000,
      odaSayisi: '4+',
      banyoSayisi: '3+',
      balkon: 'Geniş Teras',
      esyali: 'Evet',
      durum: 'Aktif',
      ozellikler: ['Havuz Manzaralı', 'Jakuzi', 'Private Asansör', 'Güvenlik'],
      hedefKitle: 'Yüksek Gelirli, Yatırımcılar',
      populerlik: 60,
      kayitTarihi: '2021-02-28',
      notlar: 'Premium segment, özel müşteriler',
    },
    { 
      id: 6, 
      ad: 'Cadde Dükkanı', 
      kategori: 'Ticari',
      aciklama: 'Cepheli ticari dükkan',
      minMetrekare: 40,
      maxMetrekare: 120,
      minFiyat: 2000000,
      maxFiyat: 8000000,
      odaSayisi: '1-2',
      banyoSayisi: '1',
      balkon: 'Yok',
      esyali: 'Hayır',
      durum: 'Aktif',
      ozellikler: ['Cadde Cephesi', 'Vitrin', 'Depo', 'WC'],
      hedefKitle: 'Esnaflar, Markalar',
      populerlik: 70,
      kayitTarihi: '2019-11-05',
      notlar: 'İşlek konumlar talep görüyor',
    },
    { 
      id: 7, 
      ad: 'Ofis', 
      kategori: 'Ticari',
      aciklama: 'Standart ofis alanı',
      minMetrekare: 30,
      maxMetrekare: 200,
      minFiyat: 1500000,
      maxFiyat: 10000000,
      odaSayisi: '1-5',
      banyoSayisi: '1-2',
      balkon: 'Opsiyonel',
      esyali: 'Hayır',
      durum: 'Aktif',
      ozellikler: ['Açık Ofis', 'Toplantı Odası', 'Klima', 'Otopark'],
      hedefKitle: 'Şirketler, Freelancerlar',
      populerlik: 65,
      kayitTarihi: '2020-07-12',
      notlar: 'Yeni nesil çalışma alanları',
    },
    { 
      id: 8, 
      ad: 'AVM Dükkanı', 
      kategori: 'Ticari',
      aciklama: 'Alışveriş merkezi dükkanı',
      minMetrekare: 25,
      maxMetrekare: 150,
      minFiyat: 3000000,
      maxFiyat: 15000000,
      odaSayisi: '1',
      banyoSayisi: '1',
      balkon: 'Yok',
      esyali: 'Hayır',
      durum: 'Aktif',
      ozellikler: ['AVM İçi', 'Klima', 'Güvenlik', 'Ortak Alanlar'],
      hedefKitle: 'Markalar, Zincirler',
      populerlik: 55,
      kayitTarihi: '2021-05-20',
      notlar: 'AVM lokasyonu önemli',
    },
    { 
      id: 9, 
      ad: 'Otopark', 
      kategori: 'Depolama',
      aciklama: 'Kapalı otopark alanı',
      minMetrekare: 15,
      maxMetrekare: 40,
      minFiyat: 250000,
      maxFiyat: 800000,
      odaSayisi: '1',
      banyoSayisi: 'Yok',
      balkon: 'Yok',
      esyali: 'Hayır',
      durum: 'Aktif',
      ozellikler: ['Kapalı', 'Güvenlik Kamerası', 'Otomatik Kapı'],
      hedefKitle: 'Araç Sahipleri',
      populerlik: 80,
      kayitTarihi: '2019-12-01',
      notlar: 'Merkezi konumlar tercih ediliyor',
    },
    { 
      id: 10, 
      ad: 'Depo', 
      kategori: 'Depolama',
      aciklama: 'Ticari depo alanı',
      minMetrekare: 50,
      maxMetrekare: 500,
      minFiyat: 500000,
      maxFiyat: 5000000,
      odaSayisi: '1',
      banyoSayisi: 'Yok',
      balkon: 'Yok',
      esyali: 'Hayır',
      durum: 'Aktif',
      ozellikler: ['Yüksek Tavan', 'Yükleme Alanı', 'Güvenlik'],
      hedefKitle: 'Firmalar, E-ticaret',
      populerlik: 45,
      kayitTarihi: '2020-09-10',
      notlar: 'Lojistik firmaları için ideal',
    },
  ];

  const filteredData = birimTipData.filter(t => {
    const matchesSearch = t.ad.toLowerCase().includes(search.toLowerCase()) ||
                         t.aciklama.toLowerCase().includes(search.toLowerCase());
    const matchesKategori = !kategoriFilter || t.kategori === kategoriFilter;
    const matchesDurum = !durumFilter || t.durum === durumFilter;
    return matchesSearch && matchesKategori && matchesDurum;
  });

  const stats = {
    toplamTip: birimTipData.length,
    konut: birimTipData.filter(t => t.kategori === 'Konut').length,
    ticari: birimTipData.filter(t => t.kategori === 'Ticari').length,
    depolama: birimTipData.filter(t => t.kategori === 'Depolama').length,
    aktif: birimTipData.filter(t => t.durum === 'Aktif').length,
    ortalamaMetrekare: Math.round(birimTipData.reduce((acc, t) => acc + (t.minMetrekare + t.maxMetrekare) / 2, 0) / birimTipData.length),
    ortalamaFiyat: Math.round(birimTipData.reduce((acc, t) => acc + (t.minFiyat + t.maxFiyat) / 2, 0) / birimTipData.length),
  };

  const kategoriler = [...new Set(birimTipData.map(t => t.kategori))];
  const durumlar = ['Aktif', 'Pasif'];

  const getKategoriIcon = (kategori: string) => {
    switch (kategori) {
      case 'Konut': return <Home className="w-4 h-4 text-blue-400" />;
      case 'Ticari': return <Store className="w-4 h-4 text-green-400" />;
      case 'Depolama': return <Building className="w-4 h-4 text-purple-400" />;
      default: return <Building className="w-4 h-4 text-gray-400" />;
    }
  };

  const getKategoriColor = (kategori: string) => {
    switch (kategori) {
      case 'Konut': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Ticari': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Depolama': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getPopulerlikColor = (populerlik: number) => {
    if (populerlik >= 80) return 'bg-green-500/20 text-green-400 border-green-500/30';
    if (populerlik >= 60) return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    if (populerlik >= 40) return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    return 'bg-red-500/20 text-red-400 border-red-500/30';
  };

  const columns = [
    { key: 'tip', title: 'Birim Tipi' },
    { key: 'ozellikler', title: 'Özellikler' },
    { key: 'metrekare', title: 'Metrekare/Fiyat' },
    { key: 'kategori', title: 'Kategori' },
    { key: 'populerlik', title: 'Popülerlik' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(t => ({
    tip: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
          {t.ad.substring(0, 1)}
        </div>
        <div>
          <div className="font-medium text-white">{t.ad}</div>
          <div className="text-sm text-gray-500">{t.aciklama}</div>
        </div>
      </div>
    ),
    ozellikler: (
      <div className="text-sm">
        <div className="text-gray-400 flex items-center gap-1"><Bed className="w-3 h-3" /> {t.odaSayisi} Oda</div>
        <div className="text-gray-400 flex items-center gap-1"><Bath className="w-3 h-3" /> {t.banyoSayisi} Banyo</div>
        <div className="text-gray-400 flex items-center gap-1"><Square className="w-3 h-3" /> {t.balkon}</div>
      </div>
    ),
    metrekare: (
      <div>
        <div className="font-semibold text-white">{t.minMetrekare}-{t.maxMetrekare} m²</div>
        <div className="text-sm text-gray-500">₺{(t.minFiyat / 1000000).toFixed(1)}M - ₺{(t.maxFiyat / 1000000).toFixed(1)}M</div>
        <div className="text-xs text-gray-400">₺{(t.minFiyat / t.minMetrekare).toFixed(0)} - ₺{(t.maxFiyat / t.maxMetrekare).toFixed(0)}/m²</div>
      </div>
    ),
    kategori: (
      <div className="flex items-center gap-2">
        {getKategoriIcon(t.kategori)}
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getKategoriColor(t.kategori)}`}>
          {t.kategori}
        </span>
      </div>
    ),
    populerlik: (
      <div>
        <div className="flex items-center gap-2 mb-1">
          <div className="flex-1 bg-gray-700 rounded-full h-2 overflow-hidden">
            <div 
              className={`h-full transition-all duration-300 ${
                t.populerlik >= 80 ? 'bg-green-500' : t.populerlik >= 60 ? 'bg-blue-500' : t.populerlik >= 40 ? 'bg-amber-500' : 'bg-red-500'
              }`}
              style={{ width: `${t.populerlik}%` }}
            />
          </div>
          <span className="text-sm font-medium text-white">{t.populerlik}%</span>
        </div>
        <div className="text-xs text-gray-500">{t.hedefKitle}</div>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedTip(t); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Birim Tipleri</h1>
          <p className="text-gray-400 mt-1">Mülk tiplerini ve özelliklerini yönetin</p>
        </div>
        <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Yeni Tip</Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamTip}</div>
          <div className="text-sm text-gray-400">Toplam Tip</div>
          <div className="text-lg font-semibold text-indigo-400 mt-1">{stats.ortalamaMetrekare} m² ortalama</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-blue-400">{stats.konut}</div>
          <div className="text-sm text-gray-400">Konut</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.ticari}</div>
          <div className="text-sm text-gray-400">Ticari</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.depolama}</div>
          <div className="text-sm text-gray-400">Depolama</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">₺{(stats.ortalamaFiyat / 1000000).toFixed(1)}M</div>
          <div className="text-sm text-gray-400">Ortalama Fiyat</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Birim tipi ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={kategoriFilter} onChange={(e) => setKategoriFilter(e.target.value)} options={[{ value: '', label: 'Tüm Kategoriler' }, ...kategoriler.map(k => ({ value: k, label: k }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tüm Durumlar' }, ...durumlar.map(d => ({ value: d, label: d }))]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Birim Tipi Detayı" size="lg">
        {selectedTip && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                {selectedTip.ad.substring(0, 1)}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedTip.ad}</h3>
                <p className="text-gray-400">{selectedTip.aciklama}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Min Metrekare</div><div className="font-medium text-white">{selectedTip.minMetrekare} m²</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Max Metrekare</div><div className="font-medium text-white">{selectedTip.maxMetrekare} m²</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Oda Sayısı</div><div className="font-medium text-white">{selectedTip.odaSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Banyo Sayısı</div><div className="font-medium text-white">{selectedTip.banyoSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Balkon</div><div className="font-medium text-white">{selectedTip.balkon}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Eşyalı</div><div className="font-medium text-white">{selectedTip.esyali}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kategori</div><div className="font-medium text-white">{selectedTip.kategori}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Popülerlik</div><div className="font-medium text-white">{selectedTip.populerlik}%</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Fiyat Aralığı</div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Minimum:</span>
                  <span className="text-white font-medium">₺{selectedTip.minFiyat.toLocaleString('tr-TR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Maksimum:</span>
                  <span className="text-white font-medium">₺{selectedTip.maxFiyat.toLocaleString('tr-TR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">m² Fiyatı:</span>
                  <span className="text-white font-medium">₺{Math.round(selectedTip.minFiyat / selectedTip.minMetrekare)} - ₺{Math.round(selectedTip.maxFiyat / selectedTip.maxMetrekare)}</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Hedef Kitle</div>
              <div className="text-white">{selectedTip.hedefKitle}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Özellikler</div>
              <div className="flex flex-wrap gap-2">
                {selectedTip.ozellikler.map((ozellik: string, index: number) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Home className="w-3 h-3 mr-1" />
                    {ozellik}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Kayıt Tarihi</div>
              <div className="text-white">{new Date(selectedTip.kayitTarihi).toLocaleDateString('tr-TR')}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedTip.notlar}</div>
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
