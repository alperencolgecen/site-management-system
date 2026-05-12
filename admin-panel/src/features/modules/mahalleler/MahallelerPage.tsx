import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, MapPin, Building, Users, Home, Mail, Phone, Globe, Calendar, TrendingUp, Map } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function MahallelerPage() {
  const [search, setSearch] = useState('');
  const [sehirFilter, setSehirFilter] = useState('');
  const [ilceFilter, setIlceFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMahalle, setSelectedMahalle] = useState<any>(null);

  // Coğrafya odaklı Türkiye mahalleleri verileri
  const mahalleData = [
    { id: 1, ad: 'Caddebostan', ilce: 'Kadıköy', sehir: 'İstanbul', postaKodu: '34728', nufus: 45000, siteSayisi: 12, yuzolcum: 2.8, kurulusYili: '1920', muhtar: 'Ahmet Yılmaz', telefon: '0216 123 4567', email: 'caddebostan@kadikoy.bel.tr', ozellikler: ['Sahil', 'Park', 'Okul', 'Sağlık Ocağı'], durum: 'Aktif' },
    { id: 2, ad: 'Fenerbahçe', ilce: 'Kadıköy', sehir: 'İstanbul', postaKodu: '34730', nufus: 38000, siteSayisi: 8, yuzolcum: 1.5, kurulusYili: '1910', muhtar: 'Mehmet Kaya', telefon: '0216 234 5678', email: 'fenerbahce@kadikoy.bel.tr', ozellikler: ['Stadyum', 'Marina', 'Kafe', 'Restoran'], durum: 'Aktif' },
    { id: 3, ad: 'Levent', ilce: 'Beşiktaş', sehir: 'İstanbul', postaKodu: '34330', nufus: 52000, siteSayisi: 15, yuzolcum: 3.2, kurulusYili: '1950', muhtar: 'Ayşe Demir', telefon: '0212 345 6789', email: 'levent@besiktas.bel.tr', ozellikler: ['İş Merkezi', 'Metro', 'Alışveriş', 'Park'], durum: 'Aktif' },
    { id: 4, ad: 'Etiler', ilce: 'Beşiktaş', sehir: 'İstanbul', postaKodu: '34340', nufus: 28000, siteSayisi: 6, yuzolcum: 2.1, kurulusYili: '1945', muhtar: 'Fatma Çelik', telefon: '0212 456 7890', email: 'etiler@besiktas.bel.tr', ozellikler: ['Üniversite', 'Lüks Konut', 'Restoran', 'Güzellik Merkezi'], durum: 'Aktif' },
    { id: 5, ad: 'Bahçelievler', ilce: 'Çankaya', sehir: 'Ankara', postaKodu: '06680', nufus: 35000, siteSayisi: 10, yuzolcum: 4.5, kurulusYili: '1960', muhtar: 'Hasan Öztürk', telefon: '0312 123 4567', email: 'bahcelievler@cankaya.bel.tr', ozellikler: ['Hastane', 'Okul', 'Park', 'Spor Salonu'], durum: 'Aktif' },
    { id: 6, ad: 'Çankaya', ilce: 'Çankaya', sehir: 'Ankara', postaKodu: '06610', nufus: 42000, siteSayisi: 14, yuzolcum: 3.8, kurulusYili: '1935', muhtar: 'Ali Veli', telefon: '0312 234 5678', email: 'cankaya@cankaya.bel.tr', ozellikler: ['Bakanlık', 'Büyükelçilik', 'Park', 'Kültür Merkezi'], durum: 'Aktif' },
    { id: 7, ad: 'Alsancak', ilce: 'Konak', sehir: 'İzmir', postaKodu: '35210', nufus: 31000, siteSayisi: 7, yuzolcum: 2.3, kurulusYili: '1850', muhtar: 'Zeynep Şahin', telefon: '0232 345 6789', email: 'alsancak@konak.bel.tr', ozellikler: ['Kordon', 'Kafe', 'Tiyatro', 'Müze'], durum: 'Aktif' },
    { id: 8, ad: 'Karsiyaka', ilce: 'Karşıyaka', sehir: 'İzmir', postaKodu: '35590', nufus: 48000, siteSayisi: 11, yuzolcum: 5.1, kurulusYili: '1900', muhtar: 'Mustafa Yılmaz', telefon: '0232 456 7890', email: 'karsiyaka@karsiyaka.bel.tr', ozellikler: ['Alışveriş', 'Stadyum', 'Marina', 'Park'], durum: 'Aktif' },
    { id: 9, ad: 'Muratpaşa', ilce: 'Muratpaşa', sehir: 'Antalya', postaKodu: '07050', nufus: 33000, siteSayisi: 9, yuzolcum: 3.6, kurulusYili: '1970', muhtar: 'Ayşe Kaya', telefon: '0242 321 9876', email: 'muratpasa@muratpasa.bel.tr', ozellikler: ['Sahil', 'Otel', 'Park', 'Alışveriş'], durum: 'Aktif' },
    { id: 10, ad: 'Konyaaltı', ilce: 'Konyaaltı', sehir: 'Antalya', postaKodu: '07070', nufus: 29000, siteSayisi: 8, yuzolcum: 4.2, kurulusYili: '1980', muhtar: 'Mehmet Demir', telefon: '0242 432 1098', email: 'konyaalti@konyaalti.bel.tr', ozellikler: ['Plaj', 'Park', 'Kafe', 'Spor Alanı'], durum: 'Aktif' },
    { id: 11, ad: 'Osmangazi', ilce: 'Osmangazi', sehir: 'Bursa', postaKodu: '16140', nufus: 41000, siteSayisi: 13, yuzolcum: 4.8, kurulusYili: '1955', muhtar: 'Fatma Öztürk', telefon: '0224 789 0123', email: 'osmangazi@osmangazi.bel.tr', ozellikler: ['Çarşı', 'Tarihi Cami', 'Park', 'Okul'], durum: 'Aktif' },
    { id: 12, ad: 'Nilüfer', ilce: 'Nilüfer', sehir: 'Bursa', postaKodu: '16220', nufus: 36000, siteSayisi: 10, yuzolcum: 3.9, kurulusYili: '1975', muhtar: 'Hasan Çelik', telefon: '0224 890 1234', email: 'nilufer@nilufer.bel.tr', ozellikler: ['Teknoloji Parkı', 'Üniversite', 'Alışveriş', 'Park'], durum: 'Aktif' },
  ];

  const filteredData = mahalleData.filter(m => {
    const matchesSearch = m.ad.toLowerCase().includes(search.toLowerCase()) ||
                         m.ilce.toLowerCase().includes(search.toLowerCase()) ||
                         m.sehir.toLowerCase().includes(search.toLowerCase());
    const matchesSehir = !sehirFilter || m.sehir === sehirFilter;
    const matchesIlce = !ilceFilter || m.ilce === ilceFilter;
    return matchesSearch && matchesSehir && matchesIlce;
  });

  const stats = {
    toplamMahalle: mahalleData.length,
    toplamNufus: mahalleData.reduce((acc, m) => acc + m.nufus, 0),
    toplamSite: mahalleData.reduce((acc, m) => acc + m.siteSayisi, 0),
    farkliSehir: [...new Set(mahalleData.map(m => m.sehir))].length,
    farkliIlce: [...new Set(mahalleData.map(m => m.ilce))].length,
    aktifMahalle: mahalleData.filter(m => m.durum === 'Aktif').length,
  };

  const sehirler = [...new Set(mahalleData.map(m => m.sehir))];
  const ilceler = [...new Set(mahalleData.map(m => m.ilce))];

  const getSehirColor = (sehir: string) => {
    const colors: { [key: string]: string } = {
      'İstanbul': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Ankara': 'bg-red-500/20 text-red-400 border-red-500/30',
      'İzmir': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Antalya': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Bursa': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    };
    return colors[sehir] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  const columns = [
    { key: 'mahalle', title: 'Mahalle' },
    { key: 'konum', title: 'Konum' },
    { key: 'nufus', title: 'Nüfus/Site' },
    { key: 'iletisim', title: 'İletişim' },
    { key: 'ozellikler', title: 'Özellikler' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(m => ({
    mahalle: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-semibold">
          {m.ad.substring(0, 2).toUpperCase()}
        </div>
        <div>
          <div className="font-medium text-white">{m.ad}</div>
          <div className="text-sm text-gray-500">PT: {m.postaKodu}</div>
        </div>
      </div>
    ),
    konum: (
      <div>
        <div className="font-medium text-white">{m.ilce}</div>
        <div className="text-sm text-gray-500">{m.sehir}</div>
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border mt-1 ${getSehirColor(m.sehir)}`}>
          <MapPin className="w-3 h-3 mr-1" />
          {m.sehir}
        </span>
      </div>
    ),
    nufus: (
      <div>
        <div className="font-semibold text-white">{m.nufus.toLocaleString('tr-TR')}</div>
        <div className="text-sm text-gray-500">{m.siteSayisi} site</div>
        <div className="text-xs text-gray-400">{m.yuzolcum} km²</div>
      </div>
    ),
    iletisim: (
      <div className="text-sm">
        <div className="text-gray-400 flex items-center gap-1"><Users className="w-3 h-3" /> {m.muhtar}</div>
        <div className="text-gray-500 flex items-center gap-1"><Phone className="w-3 h-3" /> {m.telefon}</div>
        <div className="text-gray-500 flex items-center gap-1"><Mail className="w-3 h-3" /> {m.email}</div>
      </div>
    ),
    ozellikler: (
      <div className="flex flex-wrap gap-1">
        {m.ozellikler.slice(0, 3).map((ozellik: string, index: number) => (
          <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
            {ozellik}
          </span>
        ))}
        {m.ozellikler.length > 3 && (
          <span className="text-xs text-gray-400">+{m.ozellikler.length - 3}</span>
        )}
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedMahalle(m); setIsModalOpen(true); }}>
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
        title="Mahalle Yönetimi"
        subtitle="Mahalleleri ve coğrafik özelliklerini tek bakışta yönetin — yerleşim haritasını oluşturun."
        accentColor="#00F5FF"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<Home className="w-4 h-4" />}>
              Konum Haritası
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni Mahalle
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border-emerald-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamMahalle}</div>
          <div className="text-sm text-gray-400">Toplam Mahalle</div>
          <div className="text-lg font-semibold text-emerald-400 mt-1">{stats.farkliSehir} şehir</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{(stats.toplamNufus / 1000000).toFixed(1)}M</div>
          <div className="text-sm text-gray-400">Toplam Nüfus</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.toplamSite}</div>
          <div className="text-sm text-gray-400">Toplam Site</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.farkliIlce}</div>
          <div className="text-sm text-gray-400">Farklı İlçe</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.aktifMahalle}</div>
          <div className="text-sm text-gray-400">Aktif</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Mahalle, ilçe veya şehir ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={sehirFilter} onChange={(e) => setSehirFilter(e.target.value)} options={[{ value: '', label: 'Tüm Şehirler' }, ...sehirler.map(s => ({ value: s, label: s }))]} className="w-40" />
            <Select value={ilceFilter} onChange={(e) => setIlceFilter(e.target.value)} options={[{ value: '', label: 'Tüm İlçeler' }, ...ilceler.map(i => ({ value: i, label: i }))]} className="w-40" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Mahalle Detayı" size="lg">
        {selectedMahalle && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-2xl font-bold">
                {selectedMahalle.ad.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedMahalle.ad}</h3>
                <p className="text-gray-400">{selectedMahalle.ilce} • {selectedMahalle.sehir}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Posta Kodu</div><div className="font-medium text-white">{selectedMahalle.postaKodu}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Nüfus</div><div className="font-medium text-white">{selectedMahalle.nufus.toLocaleString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Yüzölçüm</div><div className="font-medium text-white">{selectedMahalle.yuzolcum} km²</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Site Sayısı</div><div className="font-medium text-white">{selectedMahalle.siteSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kuruluş</div><div className="font-medium text-white">{selectedMahalle.kurulusYili}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Muhtar</div><div className="font-medium text-white">{selectedMahalle.muhtar}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Telefon</div><div className="font-medium text-white">{selectedMahalle.telefon}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Email</div><div className="font-medium text-white">{selectedMahalle.email}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Mahalle Özellikleri</div>
              <div className="flex flex-wrap gap-2">
                {selectedMahalle.ozellikler.map((ozellik: string, index: number) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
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
