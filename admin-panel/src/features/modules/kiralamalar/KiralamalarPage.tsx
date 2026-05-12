import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Home, Users, Calendar, DollarSign, FileText, AlertTriangle, CheckCircle, Clock, TrendingUp, CreditCard, Building, Download } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function KiralamalarPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedKira, setSelectedKira] = useState<any>(null);

  // Kira sözleşmeleri ve ödeme planları odaklı kira verileri
  const kiraData = [
    { 
      id: 1, 
      sozlesmeNo: 'K-2024-001',
      birim: 'A-101', 
      blok: 'A Blok',
      site: 'Güneş Sitesi',
      kiraci: 'Mehmet Kaya', 
      tcKimlik: '12345678901',
      telefon: '0532 123 4567',
      email: 'mehmet.kaya@email.com',
      baslangicTarihi: '2024-01-01',
      bitisTarihi: '2024-12-31',
      kiraBedeli: 8500,
      depozito: 25500,
      odemePeriyodu: 'Aylık',
      vadeSayisi: 12,
      birimTipi: '2+1 Daire',
      metrekare: 85,
      durum: 'Aktif',
      sonOdemeTarihi: '2025-01-01',
      birikmisBorc: 0,
      gecikenOdeme: 0,
      ozellikler: ['Eşyalı', 'Merkezi Isıtma', 'Otopark'],
      notlar: 'Düzenli ödeyen kiracı',
    },
    { 
      id: 2, 
      sozlesmeNo: 'K-2024-002',
      birim: 'B-202', 
      blok: 'B Blok',
      site: 'Güneş Sitesi',
      kiraci: 'Ayşe Yılmaz', 
      tcKimlik: '98765432109',
      telefon: '0533 234 5678',
      email: 'ayse.yilmaz@email.com',
      baslangicTarihi: '2024-02-01',
      bitisTarihi: '2025-01-31',
      kiraBedeli: 12000,
      depozito: 36000,
      odemePeriyodu: 'Aylık',
      vadeSayisi: 12,
      birimTipi: '3+1 Daire',
      metrekare: 120,
      durum: 'Aktif',
      sonOdemeTarihi: '2025-01-01',
      birikmisBorc: 0,
      gecikenOdeme: 0,
      ozellikler: ['Eşyasız', 'Çift Balkon', 'Havuz Manzaralı'],
      notlar: 'Yeni kiracı, ilk ay',
    },
    { 
      id: 3, 
      sozlesmeNo: 'K-2023-003',
      birim: 'C-305', 
      blok: 'C Blok',
      site: 'Güneş Sitesi',
      kiraci: 'Ali Demir', 
      tcKimlik: '45678901234',
      telefon: '0534 345 6789',
      email: 'ali.demir@email.com',
      baslangicTarihi: '2023-01-01',
      bitisTarihi: '2023-12-31',
      kiraBedeli: 7500,
      depozito: 22500,
      odemePeriyodu: 'Aylık',
      vadeSayisi: 12,
      birimTipi: '1+1 Stüdyo',
      metrekare: 45,
      durum: 'Tamamlandı',
      sonOdemeTarihi: '2023-12-01',
      birikmisBorc: 0,
      gecikenOdeme: 0,
      ozellikler: ['Eşyalı', 'Açık Mutfak', 'Balkonlu'],
      notlar: 'Sözleşme sorunsuz tamamlandı',
    },
    { 
      id: 4, 
      sozlesmeNo: 'K-2024-004',
      birim: 'D-401', 
      blok: 'D Blok',
      site: 'Deniz Sitesi',
      kiraci: 'Fatma Çelik', 
      tcKimlik: '56789012345',
      telefon: '0535 456 7890',
      email: 'fatma.celik@email.com',
      baslangicTarihi: '2024-03-15',
      bitisTarihi: '2025-03-14',
      kiraBedeli: 15000,
      depozito: 45000,
      odemePeriyodu: 'Aylık',
      vadeSayisi: 12,
      birimTipi: '4+1 Daire',
      metrekare: 165,
      durum: 'Aktif',
      sonOdemeTarihi: '2025-01-15',
      birikmisBorc: 0,
      gecikenOdeme: 15000,
      ozellikler: ['Eşyalı', 'Deniz Manzaralı', 'Jakuzi'],
      notlar: '1 ay gecikme var',
    },
    { 
      id: 5, 
      sozlesmeNo: 'K-2024-005',
      birim: 'E-502', 
      blok: 'E Blok',
      site: 'Deniz Sitesi',
      kiraci: 'Hasan Öztürk', 
      tcKimlik: '67890123456',
      telefon: '0536 567 8901',
      email: 'hasan.ozturk@email.com',
      baslangicTarihi: '2024-04-01',
      bitisTarihi: '2026-03-31',
      kiraBedeli: 10000,
      depozito: 30000,
      odemePeriyodu: '3 Aylık',
      vadeSayisi: 8,
      birimTipi: '2+1 Daire',
      metrekare: 95,
      durum: 'Aktif',
      sonOdemeTarihi: '2024-12-01',
      birikmisBorc: 0,
      gecikenOdeme: 0,
      ozellikler: ['Eşyalı', 'Bahçe', 'Garaj'],
      notlar: '3 aylık ödeme planı',
    },
    { 
      id: 6, 
      sozlesmeNo: 'K-2024-006',
      birim: 'F-203', 
      blok: 'F Blok',
      site: 'Orman Sitesi',
      kiraci: 'Zeynep Şahin', 
      tcKimlik: '78901234567',
      telefon: '0537 678 9012',
      email: 'zeynep.sahin@email.com',
      baslangicTarihi: '2024-05-01',
      bitisTarihi: '2025-04-30',
      kiraBedeli: 18000,
      depozito: 54000,
      odemePeriyodu: 'Aylık',
      vadeSayisi: 12,
      birimTipi: 'Penthouse',
      metrekare: 280,
      durum: 'Aktif',
      sonOdemeTarihi: '2025-01-01',
      birikmisBorc: 0,
      gecikenOdeme: 0,
      ozellikler: ['Eşyalı', 'Havuz Manzaralı', 'Private Asansör'],
      notlar: 'Premium daire, VIP kiracı',
    },
    { 
      id: 7, 
      sozlesmeNo: 'K-2023-007',
      birim: 'G-101', 
      blok: 'G Blok',
      site: 'Yıldız Residence',
      kiraci: 'Mustafa Yılmaz', 
      tcKimlik: '89012345678',
      telefon: '0538 789 0123',
      email: 'mustafa.yilmaz@email.com',
      baslangicTarihi: '2023-06-01',
      bitisTarihi: '2024-05-31',
      kiraBedeli: 6000,
      depozito: 18000,
      odemePeriyodu: 'Aylık',
      vadeSayisi: 12,
      birimTipi: '1+1 Stüdyo',
      metrekare: 40,
      durum: 'Fes Edildi',
      sonOdemeTarihi: '2024-04-01',
      birikmisBorc: 12000,
      gecikenOdeme: 6000,
      ozellikler: ['Eşyalı', 'Merkezi Konum'],
      notlar: 'Kiracı taşındı, fesih yapıldı',
    },
    { 
      id: 8, 
      sozlesmeNo: 'K-2024-008',
      birim: 'H-302', 
      blok: 'H Blok',
      site: 'Yıldız Residence',
      kiraci: 'Elif Demir', 
      tcKimlik: '90123456789',
      telefon: '0539 890 1234',
      email: 'elif.demir@email.com',
      baslangicTarihi: '2024-07-15',
      bitisTarihi: '2026-07-14',
      kiraBedeli: 9500,
      depozito: 28500,
      odemePeriyodu: 'Aylık',
      vadeSayisi: 24,
      birimTipi: '2+1 Daire',
      metrekare: 90,
      durum: 'Aktif',
      sonOdemeTarihi: '2025-01-15',
      birikmisBorc: 0,
      gecikenOdeme: 9500,
      ozellikler: ['Eşyalı', 'Çocuk Parkı Yakını'],
      notlar: '1 ay gecikme ödendi',
    },
  ];

  const filteredData = kiraData.filter(k => {
    const matchesSearch = k.sozlesmeNo.toLowerCase().includes(search.toLowerCase()) ||
                         k.kiraci.toLowerCase().includes(search.toLowerCase()) ||
                         k.birim.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || k.durum === durumFilter;
    const matchesTip = !tipFilter || k.birimTipi === tipFilter;
    return matchesSearch && matchesDurum && matchesTip;
  });

  const stats = {
    toplamKira: kiraData.length,
    aktif: kiraData.filter(k => k.durum === 'Aktif').length,
    tamamlandi: kiraData.filter(k => k.durum === 'Tamamlandı').length,
    fesEdildi: kiraData.filter(k => k.durum === 'Fes Edildi').length,
    aylikToplam: kiraData.filter(k => k.durum === 'Aktif' && k.odemePeriyodu === 'Aylık').reduce((acc, k) => acc + k.kiraBedeli, 0),
    yillikToplam: kiraData.filter(k => k.durum === 'Aktif' && k.odemePeriyodu === 'Yıllık').reduce((acc, k) => acc + k.kiraBedeli, 0),
    toplamDepozito: kiraData.filter(k => k.durum === 'Aktif').reduce((acc, k) => acc + k.depozito, 0),
    gecikenToplam: kiraData.reduce((acc, k) => acc + k.gecikenOdeme, 0),
  };

  const durumlar = ['Aktif', 'Tamamlandı', 'Fes Edildi'];
  const birimTipleri = [...new Set(kiraData.map(k => k.birimTipi))];

  const getDurumColor = (durum: string) => {
    switch (durum) {
      case 'Aktif': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Tamamlandı': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Fes Edildi': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getDurumIcon = (durum: string) => {
    switch (durum) {
      case 'Aktif': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'Tamamlandı': return <FileText className="w-4 h-4 text-blue-400" />;
      case 'Fes Edildi': return <AlertTriangle className="w-4 h-4 text-red-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const columns = [
    { key: 'sozlesme', title: 'Sözleşme' },
    { key: 'kiraci', title: 'Kiracı' },
    { key: 'birim', title: 'Birim' },
    { key: 'kira', title: 'Kira' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(k => ({
    sozlesme: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-semibold">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <div className="font-medium text-white">{k.sozlesmeNo}</div>
          <div className="text-sm text-gray-500">{k.odemePeriyodu}</div>
        </div>
      </div>
    ),
    kiraci: (
      <div>
        <div className="font-medium text-white">{k.kiraci}</div>
        <div className="text-sm text-gray-500">{k.telefon}</div>
        <div className="text-xs text-gray-400">{k.email}</div>
      </div>
    ),
    birim: (
      <div>
        <div className="font-medium text-white">{k.birim}</div>
        <div className="text-sm text-gray-500">{k.birimTipi}</div>
        <div className="text-xs text-gray-400">{k.metrekare} m² • {k.site}</div>
      </div>
    ),
    kira: (
      <div>
        <div className="font-semibold text-white">₺{k.kiraBedeli.toLocaleString('tr-TR')}</div>
        <div className="text-sm text-gray-500">Depozito: ₺{k.depozito.toLocaleString('tr-TR')}</div>
        <div className="text-xs text-gray-400">{k.vadeSayisi} ay</div>
      </div>
    ),
    tarih: (
      <div>
        <div className="font-medium text-white">{new Date(k.baslangicTarihi).toLocaleDateString('tr-TR')}</div>
        <div className="text-sm text-gray-500">→ {new Date(k.bitisTarihi).toLocaleDateString('tr-TR')}</div>
        <div className="text-xs text-gray-400">Son ödeme: {new Date(k.sonOdemeTarihi).toLocaleDateString('tr-TR')}</div>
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
        <Button variant="ghost" size="sm" onClick={() => { setSelectedKira(k); setIsModalOpen(true); }}>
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
        title="Kira Yönetimi"
        subtitle="Sözleşmeler, vadeler ve kiracı iletişim bilgileri — sade ve okunaklı bir özet."
        accentColor="#34d399"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<Download className="w-4 h-4" />}>
              Dışa aktar
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni Sözleşme
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamKira}</div>
          <div className="text-sm text-gray-400">Toplam Sözleşme</div>
          <div className="text-lg font-semibold text-green-400 mt-1">{stats.aktif} aktif</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-blue-400">{stats.aylikToplam.toLocaleString('tr-TR')}</div>
          <div className="text-sm text-gray-400">Aylık Toplam</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">₺{stats.toplamDepozito.toLocaleString('tr-TR')}</div>
          <div className="text-sm text-gray-400">Toplam Depozito</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.tamamlandi}</div>
          <div className="text-sm text-gray-400">Tamamlandı</div>
        </Card>
        <Card className="bg-gradient-to-br from-red-600/20 to-orange-600/20 border-red-500/30">
          <div className="text-2xl font-bold text-red-400">₺{stats.gecikenToplam.toLocaleString('tr-TR')}</div>
          <div className="text-sm text-gray-400">Geciken</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Sözleşme, kiracı veya birim ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={tipFilter} onChange={(e) => setTipFilter(e.target.value)} options={[{ value: '', label: 'Tüm Tipler' }, ...birimTipleri.map(t => ({ value: t, label: t }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tüm Durumlar' }, ...durumlar.map(d => ({ value: d, label: d }))]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Kira Sözleşme Detayı" size="lg">
        {selectedKira && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white text-2xl">
                <FileText className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedKira.sozlesmeNo}</h3>
                <p className="text-gray-400">{selectedKira.odemePeriyodu} • {selectedKira.birimTipi}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kiracı</div><div className="font-medium text-white">{selectedKira.kiraci}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Birim</div><div className="font-medium text-white">{selectedKira.birim}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Metrekare</div><div className="font-medium text-white">{selectedKira.metrekare} m²</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Durum</div><div className="font-medium text-white">{selectedKira.durum}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Başlangıç</div><div className="font-medium text-white">{new Date(selectedKira.baslangicTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Bitiş</div><div className="font-medium text-white">{new Date(selectedKira.bitisTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Vade</div><div className="font-medium text-white">{selectedKira.vadeSayisi} ay</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Son Ödeme</div><div className="font-medium text-white">{new Date(selectedKira.sonOdemeTarihi).toLocaleDateString('tr-TR')}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Finansal Bilgiler</div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Kira Bedeli:</span>
                  <span className="text-white font-medium">₺{selectedKira.kiraBedeli.toLocaleString('tr-TR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Depozito:</span>
                  <span className="text-white font-medium">₺{selectedKira.depozito.toLocaleString('tr-TR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Birikmiş Borç:</span>
                  <span className={`font-medium ${selectedKira.birikmisBorc > 0 ? 'text-red-400' : 'text-green-400'}`}>
                    ₺{selectedKira.birikmisBorc.toLocaleString('tr-TR')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Geciken Ödeme:</span>
                  <span className={`font-medium ${selectedKira.gecikenOdeme > 0 ? 'text-red-400' : 'text-green-400'}`}>
                    ₺{selectedKira.gecikenOdeme.toLocaleString('tr-TR')}
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">İletişim Bilgileri</div>
              <div className="space-y-1">
                <div className="text-gray-400">TC: {selectedKira.tcKimlik}</div>
                <div className="text-gray-400">{selectedKira.telefon}</div>
                <div className="text-gray-400">{selectedKira.email}</div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Konum Bilgileri</div>
              <div className="space-y-1">
                <div className="text-gray-400">{selectedKira.birim}</div>
                <div className="text-gray-400">{selectedKira.blok}</div>
                <div className="text-gray-400">{selectedKira.site}</div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Birim Özellikleri</div>
              <div className="flex flex-wrap gap-2">
                {selectedKira.ozellikler.map((ozellik: string, index: number) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Home className="w-3 h-3 mr-1" />
                    {ozellik}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedKira.notlar}</div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<CreditCard className="w-4 h-4" />}>Ödeme Al</Button>
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
