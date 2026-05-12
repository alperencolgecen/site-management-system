import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Building, Home, Users, MapPin, Calendar, TrendingUp, Zap, Shield, Wifi, Car, Wrench, Download } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function BloklarPage() {
  const [search, setSearch] = useState('');
  const [siteFilter, setSiteFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBlok, setSelectedBlok] = useState<any>(null);

  // Bina yönetimi odaklı blok verileri
  const blokData = [
    { 
      id: 1, 
      ad: 'A Blok', 
      site: 'Güneş Sitesi',
      etap: '1. Etap',
      katSayisi: 10,
      daireSayisi: 40,
      durum: 'Aktif',
      insaatTarihi: '2015-01-15',
      teslimTarihi: '2016-07-15',
      yapiTuru: 'Betonarme',
      asansorSayisi: 2,
      otoparkKapasitesi: 20,
      yonetici: 'Ahmet Yılmaz',
      telefon: '0532 123 4567',
      email: 'a.blok@gunessitesi.com',
      ozellikler: ['Jeneratör', 'Su Deposu', 'Yangın Merdiveni', 'CCTV'],
      teknolojik: ['Kartlı Geçiş', 'Hidrofor', 'Merkezi Isıtma', 'Wi-Fi'],
      notlar: 'Yeni jeneratör sistemi kuruldu',
    },
    { 
      id: 2, 
      ad: 'B Blok', 
      site: 'Güneş Sitesi',
      etap: '1. Etap',
      katSayisi: 8,
      daireSayisi: 32,
      durum: 'Aktif',
      insaatTarihi: '2015-03-01',
      teslimTarihi: '2016-09-15',
      yapiTuru: 'Çelik',
      asansorSayisi: 1,
      otoparkKapasitesi: 16,
      yonetici: 'Mehmet Kaya',
      telefon: '0533 234 5678',
      email: 'b.blok@gunessitesi.com',
      ozellikler: ['Asansör', 'Otopark', 'Bahçe', 'Çocuk Parkı'],
      teknolojik: ['Akıllı Ev', 'Güvenlik Kamerası', 'Merkezi Uydu'],
      notlar: 'Akıllı ev sistemleri yükseltildi',
    },
    { 
      id: 3, 
      ad: 'C Blok', 
      site: 'Güneş Sitesi',
      etap: '2. Etap',
      katSayisi: 12,
      daireSayisi: 48,
      durum: 'Aktif',
      insaatTarihi: '2023-09-01',
      teslimTarihi: '2025-04-15',
      yapiTuru: 'Yığma',
      asansorSayisi: 2,
      otoparkKapasitesi: 24,
      yonetici: 'Ali Demir',
      telefon: '0534 345 6789',
      email: 'c.blok@gunessitesi.com',
      ozellikler: ['Havuz', 'Spor Salonu', 'SPA', 'Kapalı Otopark'],
      teknolojik: ['Solar Enerji', 'Elektrikli Araç Şarj', 'Akıllı Aydınlatma'],
      notlar: 'İnşaat devam ediyor, %69 tamamlandı',
    },
    { 
      id: 4, 
      ad: 'D Blok', 
      site: 'Deniz Sitesi',
      etap: 'A Etap',
      katSayisi: 15,
      daireSayisi: 60,
      durum: 'Aktif',
      insaatTarihi: '2017-03-01',
      teslimTarihi: '2018-09-15',
      yapiTuru: 'Betonarme',
      asansorSayisi: 3,
      otoparkKapasitesi: 30,
      yonetici: 'Ayşe Kaya',
      telefon: '0535 456 7890',
      email: 'd.blok@denizsitesi.com',
      ozellikler: ['Deniz Manzaralı', 'Lift', 'Jeneratör', 'Güvenlik'],
      teknolojik: ['Akıllı Bina', 'Merkezi Iklimlendirme', 'Fiber İnternet'],
      notlar: 'Deniz manzaralı lüks daireler',
    },
    { 
      id: 5, 
      ad: 'E Blok', 
      site: 'Deniz Sitesi',
      etap: 'A Etap',
      katSayisi: 6,
      daireSayisi: 24,
      durum: 'Bakımda',
      insaatTarihi: '2017-06-01',
      teslimTarihi: '2018-12-15',
      yapiTuru: 'Betonarme',
      asansorSayisi: 1,
      otoparkKapasitesi: 12,
      yonetici: 'Fatma Çelik',
      telefon: '0536 567 8901',
      email: 'e.blok@denizsitesi.com',
      ozellikler: ['Bahçe', 'Oyun Alanı', 'Kafe', 'Yürüyüş Yolu'],
      teknolojik: ['Kartlı Geçiş', 'Hidrofor', 'Merkezi Isıtma'],
      notlar: 'Dış cephe boyası bakımı yapılıyor',
    },
    { 
      id: 6, 
      ad: 'F Blok', 
      site: 'Orman Sitesi',
      etap: 'Vadi Etap',
      katSayisi: 18,
      daireSayisi: 72,
      durum: 'Aktif',
      insaatTarihi: '2022-05-01',
      teslimTarihi: '2024-11-15',
      yapiTuru: 'Çelik',
      asansorSayisi: 4,
      otoparkKapasitesi: 36,
      yonetici: 'Hasan Öztürk',
      telefon: '0537 678 9012',
      email: 'f.blok@ormansitesi.com',
      ozellikler: ['Tenis Kortu', 'SPA', 'Gym', 'Restoran'],
      teknolojik: ['Akıllı Ev', 'Güneş Enerjisi', 'Elektrikli Araç Şarj', 'IoT'],
      notlar: 'Premium lüks blok, tüm teknolojik özellikler mevcut',
    },
    { 
      id: 7, 
      ad: 'G Blok', 
      site: 'Yıldız Residence',
      etap: 'Park Etap',
      katSayisi: 4,
      daireSayisi: 16,
      durum: 'Pasif',
      insaatTarihi: '2021-08-01',
      teslimTarihi: '2023-03-15',
      yapiTuru: 'Yığma',
      asansorSayisi: 1,
      otoparkKapasitesi: 8,
      yonetici: 'Zeynep Şahin',
      telefon: '0538 789 0123',
      email: 'g.blok@yıldızresidence.com',
      ozellikler: ['Park Alanı', 'Oyun Alanı'],
      teknolojik: ['Temel Güvenlik', 'Merkezi Isıtma'],
      notlar: 'Mali sorunlar nedeniyle kullanılmıyor',
    },
    { 
      id: 8, 
      ad: 'H Blok', 
      site: 'Yıldız Residence',
      etap: 'Park Etap',
      katSayisi: 7,
      daireSayisi: 28,
      durum: 'Aktif',
      insaatTarihi: '2021-10-01',
      teslimTarihi: '2023-05-15',
      yapiTuru: 'Betonarme',
      asansorSayisi: 2,
      otoparkKapasitesi: 14,
      yonetici: 'Mustafa Yılmaz',
      telefon: '0539 890 1234',
      email: 'h.blok@yıldızresidence.com',
      ozellikler: ['Kapalı Havuz', 'Spor Salonu', 'Kafeterya'],
      teknolojik: ['Akıllı Ev', 'Merkezi Iklimlendirme', 'Güvenlik'],
      notlar: 'Yeni spor salonu eklendi',
    },
  ];

  const filteredData = blokData.filter(b => {
    const matchesSearch = b.ad.toLowerCase().includes(search.toLowerCase()) ||
                         b.site.toLowerCase().includes(search.toLowerCase());
    const matchesSite = !siteFilter || b.site === siteFilter;
    const matchesDurum = !durumFilter || b.durum === durumFilter;
    return matchesSearch && matchesSite && matchesDurum;
  });

  const stats = {
    toplamBlok: blokData.length,
    aktif: blokData.filter(b => b.durum === 'Aktif').length,
    bakimda: blokData.filter(b => b.durum === 'Bakımda').length,
    pasif: blokData.filter(b => b.durum === 'Pasif').length,
    toplamDaire: blokData.reduce((acc, b) => acc + b.daireSayisi, 0),
    toplamKat: blokData.reduce((acc, b) => acc + b.katSayisi, 0),
    toplamOtopark: blokData.reduce((acc, b) => acc + b.otoparkKapasitesi, 0),
    ortalamaAsansor: (blokData.reduce((acc, b) => acc + b.asansorSayisi, 0) / blokData.length).toFixed(1),
  };

  const siteler = [...new Set(blokData.map(b => b.site))];
  const durumlar = ['Aktif', 'Bakımda', 'Pasif'];

  const getDurumColor = (durum: string) => {
    switch (durum) {
      case 'Aktif': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Bakımda': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Pasif': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getDurumIcon = (durum: string) => {
    switch (durum) {
      case 'Aktif': return <Shield className="w-4 h-4 text-green-400" />;
      case 'Bakımda': return <Wrench className="w-4 h-4 text-amber-400" />;
      case 'Pasif': return <Zap className="w-4 h-4 text-red-400" />;
      default: return <Shield className="w-4 h-4 text-gray-400" />;
    }
  };

  const columns = [
    { key: 'blok', title: 'Blok' },
    { key: 'konum', title: 'Konum' },
    { key: 'ozellikler', title: 'Özellikler' },
    { key: 'kapasite', title: 'Kapasite' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(b => ({
    blok: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
          {b.ad.substring(0, 1)}
        </div>
        <div>
          <div className="font-medium text-white">{b.ad}</div>
          <div className="text-sm text-gray-500">{b.yapiTuru} • {b.yonetici}</div>
        </div>
      </div>
    ),
    konum: (
      <div>
        <div className="font-medium text-white">{b.site}</div>
        <div className="text-sm text-gray-500">{b.etap}</div>
        <div className="text-xs text-gray-400">{new Date(b.teslimTarihi).toLocaleDateString('tr-TR')}</div>
      </div>
    ),
    ozellikler: (
      <div className="flex flex-wrap gap-1">
        {b.ozellikler.slice(0, 2).map((ozellik: string, index: number) => (
          <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
            {ozellik}
          </span>
        ))}
        {b.ozellikler.length > 2 && (
          <span className="text-xs text-gray-400">+{b.ozellikler.length - 2}</span>
        )}
      </div>
    ),
    kapasite: (
      <div>
        <div className="font-semibold text-white">{b.daireSayisi} Daire</div>
        <div className="text-sm text-gray-500">{b.katSayisi} Kat • {b.asansorSayisi} Asansör</div>
        <div className="text-xs text-gray-400">{b.otoparkKapasitesi} Otopark</div>
      </div>
    ),
    durum: (
      <div className="flex items-center gap-2">
        {getDurumIcon(b.durum)}
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDurumColor(b.durum)}`}>
          {b.durum}
        </span>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedBlok(b); setIsModalOpen(true); }}>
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
        title="Blok Yönetimi"
        subtitle="Kat, daire, asansör ve otopark kapasitesi — okunması kolay bir yapı özeti."
        accentColor="#60a5fa"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<Download className="w-4 h-4" />}>
              Dışa aktar
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni Blok
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamBlok}</div>
          <div className="text-sm text-gray-400">Toplam Blok</div>
          <div className="text-lg font-semibold text-blue-400 mt-1">{stats.ortalamaAsansor} ortalama asansör</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.aktif}</div>
          <div className="text-sm text-gray-400">Aktif</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.bakimda}</div>
          <div className="text-sm text-gray-400">Bakımda</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.toplamDaire}</div>
          <div className="text-sm text-gray-400">Toplam Daire</div>
        </Card>
        <Card className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 border-cyan-500/30">
          <div className="text-2xl font-bold text-cyan-400">{stats.toplamOtopark}</div>
          <div className="text-sm text-gray-400">Toplam Otopark</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Blok veya site ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={siteFilter} onChange={(e) => setSiteFilter(e.target.value)} options={[{ value: '', label: 'Tüm Siteler' }, ...siteler.map(s => ({ value: s, label: s }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tüm Durumlar' }, ...durumlar.map(d => ({ value: d, label: d }))]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Blok Detayı" size="lg">
        {selectedBlok && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                {selectedBlok.ad.substring(0, 1)}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedBlok.ad}</h3>
                <p className="text-gray-400">{selectedBlok.site} • {selectedBlok.etap}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kat Sayısı</div><div className="font-medium text-white">{selectedBlok.katSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Daire Sayısı</div><div className="font-medium text-white">{selectedBlok.daireSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Asansör</div><div className="font-medium text-white">{selectedBlok.asansorSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Otopark</div><div className="font-medium text-white">{selectedBlok.otoparkKapasitesi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Yapı Türü</div><div className="font-medium text-white">{selectedBlok.yapiTuru}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">İnşaat</div><div className="font-medium text-white">{new Date(selectedBlok.insaatTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Teslim</div><div className="font-medium text-white">{new Date(selectedBlok.teslimTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Durum</div><div className="font-medium text-white">{selectedBlok.durum}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Yönetici Bilgileri</div>
              <div className="space-y-1">
                <div className="text-gray-400">{selectedBlok.yonetici}</div>
                <div className="text-gray-400">{selectedBlok.telefon}</div>
                <div className="text-gray-400">{selectedBlok.email}</div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Blok Özellikleri</div>
              <div className="flex flex-wrap gap-2">
                {selectedBlok.ozellikler.map((ozellik: string, index: number) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Building className="w-3 h-3 mr-1" />
                    {ozellik}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Teknolojik Özellikler</div>
              <div className="flex flex-wrap gap-2">
                {selectedBlok.teknolojik.map((teknoloji: string, index: number) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-green-500/20 text-green-400 border border-green-500/30">
                    <Wifi className="w-3 h-3 mr-1" />
                    {teknoloji}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedBlok.notlar}</div>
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
