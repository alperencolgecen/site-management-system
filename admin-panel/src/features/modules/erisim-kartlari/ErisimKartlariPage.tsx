import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, CreditCard, Shield, Activity, Users, Home, Clock, AlertTriangle, CheckCircle, XCircle, RefreshCw, Lock, Unlock, Download } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function ErisimKartlariPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [kartTipiFilter, setKartTipiFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedKart, setSelectedKart] = useState<any>(null);

  // Güvenlik ve kart yönetimi odaklı erişim kartı verileri
  const erisimKartData = [
    { 
      id: 1, 
      kartNo: 'CARD001', 
      kartTipi: 'RFID',
      sakin: 'Ali Veli', 
      tcKimlik: '12345678901',
      birim: 'A-101', 
      blok: 'A Blok',
      site: 'Güneş Sitesi',
      baslangicTarihi: '2024-01-01',
      bitisTarihi: '2025-12-31',
      sonGecis: '2025-01-15 09:30',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Standart',
      yetkiliAlanlar: ['Kapı', 'Otopark', 'Havuz'],
      gecisSayisi: 342,
      sonIslem: 'Giriş',
      islemTarihi: '2025-01-15 09:30',
      notlar: 'Kart sorunsuz çalışıyor',
    },
    { 
      id: 2, 
      kartNo: 'CARD002', 
      kartTipi: 'Mifare',
      sakin: 'Fatma Yılmaz', 
      tcKimlik: '98765432109',
      birim: 'B-202', 
      blok: 'B Blok',
      site: 'Güneş Sitesi',
      baslangicTarihi: '2024-02-15',
      bitisTarihi: '2025-12-31',
      sonGecis: '2025-01-15 14:22',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Premium',
      yetkiliAlanlar: ['Kapı', 'Otopark', 'Havuz', 'Spor Salonu', 'SPA'],
      gecisSayisi: 287,
      sonIslem: 'Çıkış',
      islemTarihi: '2025-01-15 14:22',
      notlar: 'Premium üye',
    },
    { 
      id: 3, 
      kartNo: 'CARD003', 
      kartTipi: 'RFID',
      sakin: 'Hasan Demir', 
      tcKimlik: '45678901234',
      birim: 'C-305', 
      blok: 'C Blok',
      site: 'Güneş Sitesi',
      baslangicTarihi: '2024-03-01',
      bitisTarihi: '2024-12-31',
      sonGecis: '2024-12-15 18:45',
      durum: 'Pasif',
      guvenlikSeviyesi: 'Standart',
      yetkiliAlanlar: ['Kapı', 'Otopark'],
      gecisSayisi: 156,
      sonIslem: 'Kart İptal',
      islemTarihi: '2024-12-15 18:45',
      notlar: 'Taşındığı için iptal edildi',
    },
    { 
      id: 4, 
      kartNo: 'CARD004', 
      kartTipi: 'NFC',
      sakin: 'Ayşe Kaya', 
      tcKimlik: '56789012345',
      birim: 'D-401', 
      blok: 'D Blok',
      site: 'Deniz Sitesi',
      baslangicTarihi: '2024-04-10',
      bitisTarihi: '2026-12-31',
      sonGecis: '2025-01-15 16:10',
      durum: 'Aktif',
      guvenlikSeviyesi: 'VIP',
      yetkiliAlanlar: ['Kapı', 'Otopark', 'Havuz', 'Spor Salonu', 'SPA', 'Restoran', 'Tenis Kortu'],
      gecisSayisi: 423,
      sonIslem: 'Giriş',
      islemTarihi: '2025-01-15 16:10',
      notlar: 'VIP üye, tüm alanlara erişim',
    },
    { 
      id: 5, 
      kartNo: 'CARD005', 
      kartTipi: 'Mifare',
      sakin: 'Mehmet Öztürk', 
      tcKimlik: '67890123456',
      birim: 'E-502', 
      blok: 'E Blok',
      site: 'Deniz Sitesi',
      baslangicTarihi: '2024-05-20',
      bitisTarihi: '2025-12-31',
      sonGecis: '2025-01-14 20:30',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Standart',
      yetkiliAlanlar: ['Kapı', 'Otopark'],
      gecisSayisi: 198,
      sonIslem: 'Çıkış',
      islemTarihi: '2025-01-14 20:30',
      notlar: 'Normal üye',
    },
    { 
      id: 6, 
      kartNo: 'CARD006', 
      kartTipi: 'RFID',
      sakin: 'Zeynep Şahin', 
      tcKimlik: '78901234567',
      birim: 'F-203', 
      blok: 'F Blok',
      site: 'Orman Sitesi',
      baslangicTarihi: '2024-06-01',
      bitisTarihi: '2025-12-31',
      sonGecis: '2025-01-15 11:15',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Premium',
      yetkiliAlanlar: ['Kapı', 'Otopark', 'Havuz', 'Spor Salonu', 'Gym'],
      gecisSayisi: 267,
      sonIslem: 'Giriş',
      islemTarihi: '2025-01-15 11:15',
      notlar: 'Premium üye, spor alanlarına erişim',
    },
    { 
      id: 7, 
      kartNo: 'CARD007', 
      kartTipi: 'NFC',
      sakin: 'Mustafa Yılmaz', 
      tcKimlik: '89012345678',
      birim: 'G-101', 
      blok: 'G Blok',
      site: 'Yıldız Residence',
      baslangicTarihi: '2024-07-15',
      bitisTarihi: '2025-12-31',
      sonGecis: '2025-01-13 09:45',
      durum: 'Bloke',
      guvenlikSeviyesi: 'Standart',
      yetkiliAlanlar: ['Kapı', 'Otopark'],
      gecisSayisi: 89,
      sonIslem: 'Kart Bloke',
      islemTarihi: '2025-01-13 09:45',
      notlar: 'Aidat borcu nedeniyle bloke edildi',
    },
    { 
      id: 8, 
      kartNo: 'CARD008', 
      kartTipi: 'Mifare',
      sakin: 'Elif Demir', 
      tcKimlik: '90123456789',
      birim: 'H-302', 
      blok: 'H Blok',
      site: 'Yıldız Residence',
      baslangicTarihi: '2024-08-01',
      bitisTarihi: '2026-12-31',
      sonGecis: '2025-01-15 13:20',
      durum: 'Aktif',
      guvenlikSeviyesi: 'VIP',
      yetkiliAlanlar: ['Kapı', 'Otopark', 'Havuz', 'Spor Salonu', 'SPA', 'Restoran'],
      gecisSayisi: 178,
      sonIslem: 'Giriş',
      islemTarihi: '2025-01-15 13:20',
      notlar: 'VIP üye, tüm alanlara erişim',
    },
  ];

  const filteredData = erisimKartData.filter(k => {
    const matchesSearch = k.kartNo.toLowerCase().includes(search.toLowerCase()) ||
                         k.sakin.toLowerCase().includes(search.toLowerCase()) ||
                         k.birim.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || k.durum === durumFilter;
    const matchesKartTipi = !kartTipiFilter || k.kartTipi === kartTipiFilter;
    return matchesSearch && matchesDurum && matchesKartTipi;
  });

  const stats = {
    toplamKart: erisimKartData.length,
    aktif: erisimKartData.filter(k => k.durum === 'Aktif').length,
    pasif: erisimKartData.filter(k => k.durum === 'Pasif').length,
    bloke: erisimKartData.filter(k => k.durum === 'Bloke').length,
    rfid: erisimKartData.filter(k => k.kartTipi === 'RFID').length,
    mifare: erisimKartData.filter(k => k.kartTipi === 'Mifare').length,
    nfc: erisimKartData.filter(k => k.kartTipi === 'NFC').length,
    vip: erisimKartData.filter(k => k.guvenlikSeviyesi === 'VIP').length,
    premium: erisimKartData.filter(k => k.guvenlikSeviyesi === 'Premium').length,
    toplamGecis: erisimKartData.reduce((acc, k) => acc + k.gecisSayisi, 0),
  };

  const kartTipleri = [...new Set(erisimKartData.map(k => k.kartTipi))];
  const durumlar = ['Aktif', 'Pasif', 'Bloke'];

  const getDurumColor = (durum: string) => {
    switch (durum) {
      case 'Aktif': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Pasif': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'Bloke': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getDurumIcon = (durum: string) => {
    switch (durum) {
      case 'Aktif': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'Pasif': return <XCircle className="w-4 h-4 text-gray-400" />;
      case 'Bloke': return <Lock className="w-4 h-4 text-red-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getGuvenlikSeviyesiColor = (seviye: string) => {
    switch (seviye) {
      case 'VIP': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Premium': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Standart': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getKartTipiIcon = (tip: string) => {
    switch (tip) {
      case 'RFID': return <CreditCard className="w-4 h-4 text-blue-400" />;
      case 'Mifare': return <Shield className="w-4 h-4 text-green-400" />;
      case 'NFC': return <Unlock className="w-4 h-4 text-purple-400" />;
      default: return <CreditCard className="w-4 h-4 text-gray-400" />;
    }
  };

  const columns = [
    { key: 'kart', title: 'Kart Bilgisi' },
    { key: 'sakin', title: 'Sakin' },
    { key: 'konum', title: 'Konum' },
    { key: 'gecis', title: 'Geçiş' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(k => ({
    kart: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
          {getKartTipiIcon(k.kartTipi)}
        </div>
        <div>
          <div className="font-medium text-white">{k.kartNo}</div>
          <div className="text-sm text-gray-500">{k.kartTipi} • {k.guvenlikSeviyesi}</div>
        </div>
      </div>
    ),
    sakin: (
      <div>
        <div className="font-medium text-white">{k.sakin}</div>
        <div className="text-sm text-gray-500">TC: {k.tcKimlik}</div>
      </div>
    ),
    konum: (
      <div>
        <div className="font-medium text-white">{k.birim}</div>
        <div className="text-sm text-gray-500">{k.blok} • {k.site}</div>
      </div>
    ),
    gecis: (
      <div>
        <div className="font-semibold text-white">{k.gecisSayisi} Geçiş</div>
        <div className="text-sm text-gray-500">Son: {k.sonGecis}</div>
        <div className="text-xs text-gray-400">{k.sonIslem}</div>
      </div>
    ),
    durum: (
      <div className="flex items-center gap-2">
        {getDurumIcon(k.durum)}
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDurumColor(k.durum)}`}>
          {k.durum}
        </span>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedKart(k); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <RefreshCw className="w-4 h-4" />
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
        title="Erişim Kartları"
        subtitle="RFID ve NFC kartlarını, alan yetkilerini ve geçiş aktivitesini tek ekrandan izleyin."
        accentColor="#818cf8"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<Download className="w-4 h-4" />}>
              Dışa aktar
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni Kart
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamKart}</div>
          <div className="text-sm text-gray-400">Toplam Kart</div>
          <div className="text-lg font-semibold text-blue-400 mt-1">{stats.toplamGecis} toplam geçiş</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.aktif}</div>
          <div className="text-sm text-gray-400">Aktif</div>
        </Card>
        <Card className="bg-gradient-to-br from-red-600/20 to-orange-600/20 border-red-500/30">
          <div className="text-2xl font-bold text-red-400">{stats.bloke}</div>
          <div className="text-sm text-gray-400">Bloke</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.vip}</div>
          <div className="text-sm text-gray-400">VIP Üye</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.rfid + stats.mifare + stats.nfc}</div>
          <div className="text-sm text-gray-400">Teknoloji</div>
        </Card>
      </div>

      <Card className="border-white/[0.06] bg-[#0f1016]/95">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-white">Kayıtlar</h2>
          <p className="text-xs text-gray-500 mt-0.5">{filteredData.length} kart listeleniyor</p>
        </div>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Kart, sakin veya birim ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={kartTipiFilter} onChange={(e) => setKartTipiFilter(e.target.value)} options={[{ value: '', label: 'Tüm Kartlar' }, ...kartTipleri.map(k => ({ value: k, label: k }))]} className="w-32" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tüm Durumlar' }, ...durumlar.map(d => ({ value: d, label: d }))]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Erişim Kartı Detayı" size="lg">
        {selectedKart && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl">
                {getKartTipiIcon(selectedKart.kartTipi)}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedKart.kartNo}</h3>
                <p className="text-gray-400">{selectedKart.kartTipi} • {selectedKart.guvenlikSeviyesi}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Sakin</div><div className="font-medium text-white">{selectedKart.sakin}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">TC Kimlik</div><div className="font-medium text-white">{selectedKart.tcKimlik}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Birim</div><div className="font-medium text-white">{selectedKart.birim}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Durum</div><div className="font-medium text-white">{selectedKart.durum}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Başlangıç</div><div className="font-medium text-white">{new Date(selectedKart.baslangicTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Bitiş</div><div className="font-medium text-white">{new Date(selectedKart.bitisTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Geçiş Sayısı</div><div className="font-medium text-white">{selectedKart.gecisSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Son Geçiş</div><div className="font-medium text-white">{selectedKart.sonGecis}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Konum Bilgileri</div>
              <div className="space-y-1">
                <div className="text-gray-400">{selectedKart.birim}</div>
                <div className="text-gray-400">{selectedKart.blok}</div>
                <div className="text-gray-400">{selectedKart.site}</div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Yetkili Alanlar</div>
              <div className="flex flex-wrap gap-2">
                {selectedKart.yetkiliAlanlar.map((alan: string, index: number) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Shield className="w-3 h-3 mr-1" />
                    {alan}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Son İşlem</div>
              <div className="space-y-1">
                <div className="text-gray-400">İşlem: {selectedKart.sonIslem}</div>
                <div className="text-gray-400">Tarih: {selectedKart.islemTarihi}</div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedKart.notlar}</div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<RefreshCw className="w-4 h-4" />}>Yenile</Button>
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
