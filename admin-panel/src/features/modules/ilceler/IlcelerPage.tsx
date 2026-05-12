import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, MapPin, Building, Users, Home, Mail, Phone, Globe, Calendar, TrendingUp, Map, Camera } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function IlcelerPage() {
  const [search, setSearch] = useState('');
  const [sehirFilter, setSehirFilter] = useState('');
  const [bolgeFilter, setBolgeFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIlce, setSelectedIlce] = useState<any>(null);

  // Coğrafya odaklı Türkiye ilçeleri verileri
  const ilceData = [
    { id: 1, ad: 'Kadıköy', sehir: 'İstanbul', bolge: 'Marmara', nufus: 680000, yuzolcum: 25.1, mahalleSayisi: 21, kurulusYili: '1926', kaymakam: 'Ahmet Yılmaz', telefon: '0216 123 4567', email: 'kadikoy@istanbul.bel.tr', ekonomi: 'Ticaret, Turizm, Eğitim', turistikYerler: ['Kadıköy Pazarı', 'Moda Sahil', 'Suadiye Plajı'], ozellikler: ['Sahil', 'Üniversite', 'Hastane', 'Alışveriş'], durum: 'Aktif' },
    { id: 2, ad: 'Beşiktaş', sehir: 'İstanbul', bolge: 'Marmara', nufus: 185000, yuzolcum: 8.4, mahalleSayisi: 23, kurulusYili: '1930', kaymakam: 'Mehmet Kaya', telefon: '0212 234 5678', email: 'besiktas@istanbul.bel.tr', ekonomi: 'Finans, Spor, Turizm', turistikYerler: ['Beşiktaş Stadyumu', 'Dolmabahçe Sarayı', 'Çırağan Sarayı'], ozellikler: ['Stadyum', 'Saray', 'Marina', 'Üniversite'], durum: 'Aktif' },
    { id: 3, ad: 'Şişli', sehir: 'İstanbul', bolge: 'Marmara', nufus: 270000, yuzolcum: 11.2, mahalleSayisi: 25, kurulusYili: '1926', kaymakam: 'Ayşe Demir', telefon: '0212 345 6789', email: 'sisli@istanbul.bel.tr', ekonomi: 'Ticaret, Alışveriş, Konaklama', turistikYerler: ['İstanbul Cevahir', 'Maçka Parkı', 'Nişantaşı'], ozellikler: ['Alışveriş Merkezi', 'Park', 'Otel', 'Restoran'], durum: 'Aktif' },
    { id: 4, ad: 'Çankaya', sehir: 'Ankara', bolge: 'İç Anadolu', nufus: 930000, yuzolcum: 268.4, mahalleSayisi: 69, kurulusYili: '1936', kaymakam: 'Hasan Öztürk', telefon: '0312 456 7890', email: 'cankaya@ankara.bel.tr', ekonomi: 'Yönetim, Diplomasi, Eğitim', turistikYerler: ['Anıtkabir', 'Kocatepe Camii', 'Atakule'], ozellikler: ['Bakanlık', 'Büyükelçilik', 'Üniversite', 'Park'], durum: 'Aktif' },
    { id: 5, ad: 'Keçiören', sehir: 'Ankara', bolge: 'İç Anadolu', nufus: 920000, yuzolcum: 189.3, mahalleSayisi: 51, kurulusYili: '1983', kaymakam: 'Ali Veli', telefon: '0312 567 8901', email: 'kecioren@ankara.bel.tr', ekonomi: 'Sanayi, Ticaret, Konut', turistikYerler: ['Güvenpark', 'Ankara Kalesi'], ozellikler: ['Sanayi', 'Park', 'Alışveriş', 'Hastane'], durum: 'Aktif' },
    { id: 6, ad: 'Konak', sehir: 'İzmir', bolge: 'Ege', nufus: 340000, yuzolcum: 23.5, mahalleSayisi: 20, kurulusYili: '1923', kaymakam: 'Zeynep Şahin', telefon: '0232 345 6789', email: 'konak@izmir.bel.tr', ekonomi: 'Ticaret, Turizm, Kültür', turistikYerler: ['Kordon', 'Saat Kulesi', 'Konak Meydanı'], ozellikler: ['Sahil', 'Tiyatro', 'Müze', 'Kafe'], durum: 'Aktif' },
    { id: 7, ad: 'Karşıyaka', sehir: 'İzmir', bolge: 'Ege', nufus: 520000, yuzolcum: 64.6, mahalleSayisi: 23, kurulusYili: '1923', kaymakam: 'Mustafa Yılmaz', telefon: '0232 456 7890', email: 'karsiyaka@izmir.bel.tr', ekonomi: 'Sanayi, Ticaret, Konut', turistikYerler: ['Karşıyaka Çarşı', 'Bostanlı Limanı'], ozellikler: ['Liman', 'Stadyum', 'Alışveriş', 'Park'], durum: 'Aktif' },
    { id: 8, ad: 'Muratpaşa', sehir: 'Antalya', bolge: 'Akdeniz', nufus: 450000, yuzolcum: 96.2, mahalleSayisi: 36, kurulusYili: '1923', kaymakam: 'Ayşe Kaya', telefon: '0242 321 9876', email: 'muratpasa@antalya.bel.tr', ekonomi: 'Turizm, Ticaret, Konut', turistikYerler: ['Kaleiçi', 'Konyaaltı Plajı', 'Karaalioğlu Parkı'], ozellikler: ['Sahil', 'Otel', 'Park', 'Tarihi Yer'], durum: 'Aktif' },
    { id: 9, ad: 'Kepez', sehir: 'Antalya', bolge: 'Akdeniz', nufus: 580000, yuzolcum: 470.3, mahalleSayisi: 58, kurulusYili: '1923', kaymakam: 'Mehmet Demir', telefon: '0242 432 1098', email: 'kepez@antalya.bel.tr', ekonomi: 'Sanayi, Tarım, Konut', turistikYerler: ['Düden Şelalesi', 'Kepez Antik Tiyatro'], ozellikler: ['Şelale', 'Tiyatro', 'Sanayi', 'Park'], durum: 'Aktif' },
    { id: 10, ad: 'Osmangazi', sehir: 'Bursa', bolge: 'Marmara', nufus: 780000, yuzolcum: 532.8, mahalleSayisi: 71, kurulusYili: '1923', kaymakam: 'Fatma Öztürk', telefon: '0224 789 0123', email: 'osmangazi@bursa.bel.tr', ekonomi: 'Sanayi, Ticaret, Turizm', turistikYerler: ['Ulu Cami', 'Tophane', 'Koza Han'], ozellikler: ['Tarihi Cami', 'Çarşı', 'Han', 'Park'], durum: 'Aktif' },
    { id: 11, ad: 'Nilüfer', sehir: 'Bursa', bolge: 'Marmara', nufus: 650000, yuzolcum: 617.9, mahalleSayisi: 64, kurulusYili: '1987', kaymakam: 'Hasan Çelik', telefon: '0224 890 1234', email: 'nilufer@bursa.bel.tr', ekonomi: 'Teknoloji, Eğitim, Konut', turistikYerler: ['Uludağ Üniversitesi', 'Kent Ormanı'], ozellikler: ['Üniversite', 'Teknoloji Parkı', 'Orman', 'Alışveriş'], durum: 'Aktif' },
    { id: 12, ad: 'Yıldırım', sehir: 'Bursa', bolge: 'Marmara', nufus: 720000, yuzolcum: 598.6, mahalleSayisi: 69, kurulusYili: '1987', kaymakam: 'Ali Demir', telefon: '0224 901 2345', email: 'yildirim@bursa.bel.tr', ekonomi: 'Sanayi, Tarım, Konut', turistikYerler: ['Yıldırım Camii', 'Küçük Sanayi Sitesi'], ozellikler: ['Cami', 'Sanayi', 'Park', 'Alışveriş'], durum: 'Aktif' },
  ];

  const filteredData = ilceData.filter(i => {
    const matchesSearch = i.ad.toLowerCase().includes(search.toLowerCase()) ||
                         i.sehir.toLowerCase().includes(search.toLowerCase());
    const matchesSehir = !sehirFilter || i.sehir === sehirFilter;
    const matchesBolge = !bolgeFilter || i.bolge === bolgeFilter;
    return matchesSearch && matchesSehir && matchesBolge;
  });

  const stats = {
    toplamIlce: ilceData.length,
    toplamNufus: ilceData.reduce((acc, i) => acc + i.nufus, 0),
    toplamMahalle: ilceData.reduce((acc, i) => acc + i.mahalleSayisi, 0),
    farkliSehir: [...new Set(ilceData.map(i => i.sehir))].length,
    farkliBolge: [...new Set(ilceData.map(i => i.bolge))].length,
    aktifIlce: ilceData.filter(i => i.durum === 'Aktif').length,
  };

  const sehirler = [...new Set(ilceData.map(i => i.sehir))];
  const bolgeler = [...new Set(ilceData.map(i => i.bolge))];

  const getBolgeColor = (bolge: string) => {
    const colors: { [key: string]: string } = {
      'Marmara': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'İç Anadolu': 'bg-red-500/20 text-red-400 border-red-500/30',
      'Ege': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Akdeniz': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Karadeniz': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    };
    return colors[bolge] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  const columns = [
    { key: 'ilce', title: 'İlçe' },
    { key: 'konum', title: 'Konum' },
    { key: 'nufus', title: 'Nüfus/Mahalle' },
    { key: 'iletisim', title: 'İletişim' },
    { key: 'ekonomi', title: 'Ekonomi' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(i => ({
    ilce: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-semibold">
          {i.ad.substring(0, 2).toUpperCase()}
        </div>
        <div>
          <div className="font-medium text-white">{i.ad}</div>
          <div className="text-sm text-gray-500">Kuruluş: {i.kurulusYili}</div>
        </div>
      </div>
    ),
    konum: (
      <div>
        <div className="font-medium text-white">{i.sehir}</div>
        <div className="text-sm text-gray-500">{i.yuzolcum} km²</div>
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border mt-1 ${getBolgeColor(i.bolge)}`}>
          <MapPin className="w-3 h-3 mr-1" />
          {i.bolge}
        </span>
      </div>
    ),
    nufus: (
      <div>
        <div className="font-semibold text-white">{i.nufus.toLocaleString('tr-TR')}</div>
        <div className="text-sm text-gray-500">{i.mahalleSayisi} mahalle</div>
        <div className="text-xs text-gray-400">{(i.nufus / i.yuzolcum).toFixed(0)} /km²</div>
      </div>
    ),
    iletisim: (
      <div className="text-sm">
        <div className="text-gray-400 flex items-center gap-1"><Users className="w-3 h-3" /> {i.kaymakam}</div>
        <div className="text-gray-500 flex items-center gap-1"><Phone className="w-3 h-3" /> {i.telefon}</div>
        <div className="text-gray-500 flex items-center gap-1"><Mail className="w-3 h-3" /> {i.email}</div>
      </div>
    ),
    ekonomi: (
      <div>
        <div className="text-sm text-gray-300">{i.ekonomi}</div>
        <div className="flex flex-wrap gap-1 mt-1">
          {i.ozellikler.slice(0, 2).map((ozellik: string, index: number) => (
            <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
              {ozellik}
            </span>
          ))}
        </div>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedIlce(i); setIsModalOpen(true); }}>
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
        title="İlçe Yönetimi"
        subtitle="İlçeleri ve coğrafik özelliklerini tek bakışta yönetin — şehir ağını oluşturun."
        accentColor="#00F5FF"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<Map className="w-4 h-4" />}>
              Bölge Analizi
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni İlçe
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-orange-600/20 to-red-600/20 border-orange-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamIlce}</div>
          <div className="text-sm text-gray-400">Toplam İlçe</div>
          <div className="text-lg font-semibold text-orange-400 mt-1">{stats.farkliSehir} şehir</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{(stats.toplamNufus / 1000000).toFixed(1)}M</div>
          <div className="text-sm text-gray-400">Toplam Nüfus</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.toplamMahalle}</div>
          <div className="text-sm text-gray-400">Toplam Mahalle</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.farkliBolge}</div>
          <div className="text-sm text-gray-400">Farklı Bölge</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.aktifIlce}</div>
          <div className="text-sm text-gray-400">Aktif</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="İlçe veya şehir ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={sehirFilter} onChange={(e) => setSehirFilter(e.target.value)} options={[{ value: '', label: 'Tüm Şehirler' }, ...sehirler.map(s => ({ value: s, label: s }))]} className="w-40" />
            <Select value={bolgeFilter} onChange={(e) => setBolgeFilter(e.target.value)} options={[{ value: '', label: 'Tüm Bölgeler' }, ...bolgeler.map(b => ({ value: b, label: b }))]} className="w-40" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="İlçe Detayı" size="lg">
        {selectedIlce && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white text-2xl font-bold">
                {selectedIlce.ad.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedIlce.ad}</h3>
                <p className="text-gray-400">{selectedIlce.sehir} • {selectedIlce.bolge}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Nüfus</div><div className="font-medium text-white">{selectedIlce.nufus.toLocaleString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Yüzölçüm</div><div className="font-medium text-white">{selectedIlce.yuzolcum} km²</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Mahalle Sayısı</div><div className="font-medium text-white">{selectedIlce.mahalleSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kuruluş</div><div className="font-medium text-white">{selectedIlce.kurulusYili}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kaymakam</div><div className="font-medium text-white">{selectedIlce.kaymakam}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Telefon</div><div className="font-medium text-white">{selectedIlce.telefon}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Email</div><div className="font-medium text-white">{selectedIlce.email}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Nüfus Yoğunluğu</div><div className="font-medium text-white">{(selectedIlce.nufus / selectedIlce.yuzolcum).toFixed(0)} /km²</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ekonomi</div>
              <div className="text-white">{selectedIlce.ekonomi}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Turistik Yerler</div>
              <div className="flex flex-wrap gap-2">
                {selectedIlce.turistikYerler.map((yer: string, index: number) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Camera className="w-3 h-3 mr-1" />
                    {yer}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">İlçe Özellikleri</div>
              <div className="flex flex-wrap gap-2">
                {selectedIlce.ozellikler.map((ozellik: string, index: number) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-green-500/20 text-green-400 border border-green-500/30">
                    <Map className="w-3 h-3 mr-1" />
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
