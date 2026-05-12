import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Users, UserCheck, Calendar, Shield, Clock, AlertTriangle, CheckCircle, Key, Settings, Mail, Phone, MapPin, Download } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function KullaniciRolPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [rolFilter, setRolFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAtama, setSelectedAtama] = useState<any>(null);

  // Kullanıcı rol atamaları odaklı veriler
  const kullaniciRolData = [
    { 
      id: 1, 
      kullaniciAdi: 'Ali Veli',
      kullaniciEmail: 'ali.veli@site.com',
      kullaniciTelefon: '0532 123 4567',
      rolAdi: 'Super Admin',
      rolSeviyesi: 'Level 1',
      guvenlikSeviyesi: 'Maximum',
      atamaTarihi: '2020-01-01',
      baslangicTarihi: '2020-01-01',
      bitisTarihi: '2030-01-01',
      durum: 'Aktif',
      atanmaNedeni: 'Sistem kurucusu',
      atanmaYapan: 'System',
      sonGiris: '2025-01-15 09:30',
      yetkiSayisi: 45,
      birimSayisi: 0,
      notlar: 'Tam yetkili sistem yöneticisi',
    },
    { 
      id: 2, 
      kullaniciAdi: 'Ayşe Yılmaz',
      kullaniciEmail: 'ayse.yilmaz@site.com',
      kullaniciTelefon: '0533 234 5678',
      rolAdi: 'Site Yöneticisi',
      rolSeviyesi: 'Level 2',
      guvenlikSeviyesi: 'Yüksek',
      atamaTarihi: '2020-01-15',
      baslangicTarihi: '2020-01-15',
      bitisTarihi: '2028-01-15',
      durum: 'Aktif',
      atanmaNedeni: 'Site yönetimi ihtiyacı',
      atanmaYapan: 'Ali Veli',
      sonGiris: '2025-01-15 08:45',
      yetkiSayisi: 38,
      birimSayisi: 15,
      notlar: 'Ana site yöneticisi',
    },
    { 
      id: 3, 
      kullaniciAdi: 'Mehmet Kaya',
      kullaniciEmail: 'mehmet.kaya@site.com',
      kullaniciTelefon: '0534 345 6789',
      rolAdi: 'Finans Yöneticisi',
      rolSeviyesi: 'Level 3',
      guvenlikSeviyesi: 'Yüksek',
      atamaTarihi: '2020-02-01',
      baslangicTarihi: '2020-02-01',
      bitisTarihi: '2027-02-01',
      durum: 'Aktif',
      atanmaNedeni: 'Finansal operasyonlar',
      atanmaYapan: 'Ayşe Yılmaz',
      sonGiris: '2025-01-15 10:15',
      yetkiSayisi: 25,
      birimSayisi: 8,
      notlar: 'Finans departmanı sorumlusu',
    },
    { 
      id: 4, 
      kullaniciAdi: 'Fatma Çelik',
      kullaniciEmail: 'fatma.celik@site.com',
      kullaniciTelefon: '0535 456 7890',
      rolAdi: 'Güvenlik Amiri',
      rolSeviyesi: 'Level 3',
      guvenlikSeviyesi: 'Yüksek',
      atamaTarihi: '2020-03-01',
      baslangicTarihi: '2020-03-01',
      bitisTarihi: '2026-03-01',
      durum: 'Aktif',
      atanmaNedeni: 'Güvenlik ekibi yönetimi',
      atanmaYapan: 'Ayşe Yılmaz',
      sonGiris: '2025-01-15 07:30',
      yetkiSayisi: 22,
      birimSayisi: 5,
      notlar: 'Güvenlik departmanı başkanı',
    },
    { 
      id: 5, 
      kullaniciAdi: 'Hasan Öztürk',
      kullaniciEmail: 'hasan.ozturk@site.com',
      kullaniciTelefon: '0536 567 8901',
      rolAdi: 'Teknik Servis',
      rolSeviyesi: 'Level 4',
      guvenlikSeviyesi: 'Orta',
      atamaTarihi: '2020-04-01',
      baslangicTarihi: '2020-04-01',
      bitisTarihi: '2025-04-01',
      durum: 'Aktif',
      atanmaNedeni: 'Teknik bakım ve servis',
      atanmaYapan: 'Ayşe Yılmaz',
      sonGiris: '2025-01-14 16:20',
      yetkiSayisi: 18,
      birimSayisi: 12,
      notlar: 'Teknik servis sorumlusu',
    },
    { 
      id: 6, 
      kullaniciAdi: 'Zeynep Şahin',
      kullaniciEmail: 'zeynep.sahin@site.com',
      kullaniciTelefon: '0537 678 9012',
      rolAdi: 'Sakin',
      rolSeviyesi: 'Level 5',
      guvenlikSeviyesi: 'Düşük',
      atamaTarihi: '2020-05-01',
      baslangicTarihi: '2020-05-01',
      bitisTarihi: '2025-05-01',
      durum: 'Aktif',
      atanmaNedeni: 'Site sakini',
      atanmaYapan: 'Ayşe Yılmaz',
      sonGiris: '2025-01-15 18:45',
      yetkiSayisi: 12,
      birimSayisi: 1,
      notlar: 'A-101 daire sahibi',
    },
    { 
      id: 7, 
      kullaniciAdi: 'Mustafa Yılmaz',
      kullaniciEmail: 'mustafa.yilmaz@site.com',
      kullaniciTelefon: '0538 789 0123',
      rolAdi: 'Misafir Kullanıcı',
      rolSeviyesi: 'Level 6',
      guvenlikSeviyesi: 'Minimum',
      atamaTarihi: '2024-06-01',
      baslangicTarihi: '2024-06-01',
      bitisTarihi: '2024-12-31',
      durum: 'Pasif',
      atanmaNedeni: 'Geçici ziyaretçi erişimi',
      atanmaYapan: 'Zeynep Şahin',
      sonGiris: '2024-11-30 14:20',
      yetkiSayisi: 6,
      birimSayisi: 0,
      notlar: 'Geçici erişim süresi dolmuş',
    },
    { 
      id: 8, 
      kullaniciAdi: 'Elif Demir',
      kullaniciEmail: 'elif.demir@site.com',
      kullaniciTelefon: '0539 890 1234',
      rolAdi: 'Denetçi',
      rolSeviyesi: 'Level 2',
      guvenlikSeviyesi: 'Very High',
      atamaTarihi: '2021-01-01',
      baslangicTarihi: '2021-01-01',
      bitisTarihi: '2026-01-01',
      durum: 'Aktif',
      atanmaNedeni: 'Sistem denetimi',
      atanmaYapan: 'Ali Veli',
      sonGiris: '2025-01-15 12:00',
      yetkiSayisi: 20,
      birimSayisi: 0,
      notlar: 'Denetim ve izleme yetkili',
    },
    { 
      id: 9, 
      kullaniciAdi: 'Hakan Korkmaz',
      kullaniciEmail: 'hakan.korkmaz@site.com',
      kullaniciTelefon: '0531 111 2222',
      rolAdi: 'Hukuk Danışmanı',
      rolSeviyesi: 'Level 3',
      guvenlikSeviyesi: 'Yüksek',
      atamaTarihi: '2021-02-01',
      baslangicTarihi: '2021-02-01',
      bitisTarihi: '2024-02-01',
      durum: 'Pasif',
      atanmaNedeni: 'Hukuki danışmanlık',
      atanmaYapan: 'Ayşe Yılmaz',
      sonGiris: '2024-01-30 17:30',
      yetkiSayisi: 15,
      birimSayisi: 0,
      notlar: 'Sözleşme sona ermiş',
    },
    { 
      id: 10, 
      kullaniciAdi: 'Selin Aksoy',
      kullaniciEmail: 'selin.aksoy@site.com',
      kullaniciTelefon: '0530 999 8888',
      rolAdi: 'İK Yöneticisi',
      rolSeviyesi: 'Level 3',
      guvenlikSeviyesi: 'Yüksek',
      atamaTarihi: '2021-03-01',
      baslangicTarihi: '2021-03-01',
      bitisTarihi: '2026-03-01',
      durum: 'Aktif',
      atanmaNedeni: 'İK ve personel yönetimi',
      atanmaYapan: 'Ayşe Yılmaz',
      sonGiris: '2025-01-15 11:30',
      yetkiSayisi: 16,
      birimSayisi: 3,
      notlar: 'İK departmanı sorumlusu',
    },
  ];

  const filteredData = kullaniciRolData.filter(k => {
    const matchesSearch = k.kullaniciAdi.toLowerCase().includes(search.toLowerCase()) ||
                         k.kullaniciEmail.toLowerCase().includes(search.toLowerCase()) ||
                         k.rolAdi.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || k.durum === durumFilter;
    const matchesRol = !rolFilter || k.rolAdi === rolFilter;
    return matchesSearch && matchesDurum && matchesRol;
  });

  const stats = {
    toplamAtama: kullaniciRolData.length,
    aktif: kullaniciRolData.filter(k => k.durum === 'Aktif').length,
    pasif: kullaniciRolData.filter(k => k.durum === 'Pasif').length,
    toplamYetki: kullaniciRolData.reduce((acc, k) => acc + k.yetkiSayisi, 0),
    ortalamaYetki: Math.round(kullaniciRolData.reduce((acc, k) => acc + k.yetkiSayisi, 0) / kullaniciRolData.length),
    yuksekSeviye: kullaniciRolData.filter(k => parseInt(k.rolSeviyesi.split(' ')[1]) <= 3).length,
    dusukSeviye: kullaniciRolData.filter(k => parseInt(k.rolSeviyesi.split(' ')[1]) >= 4).length,
    toplamBirim: kullaniciRolData.reduce((acc, k) => acc + k.birimSayisi, 0),
  };

  const durumlar = ['Aktif', 'Pasif'];
  const roller = [...new Set(kullaniciRolData.map(k => k.rolAdi))];

  const getDurumColor = (durum: string) => {
    switch (durum) {
      case 'Aktif': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Pasif': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getSeviyeColor = (seviye: string) => {
    const level = parseInt(seviye.split(' ')[1]);
    if (level <= 2) return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
    if (level <= 3) return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    if (level <= 4) return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  const getGuvenlikSeviyesiColor = (seviye: string) => {
    switch (seviye) {
      case 'Maximum': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Very High': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'Yüksek': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Orta': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Düşük': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Minimum': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const columns = [
    { key: 'kullanici', title: 'Kullanıcı' },
    { key: 'rol', title: 'Rol' },
    { key: 'atama', title: 'Atama' },
    { key: 'yetki', title: 'Yetki' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(k => ({
    kullanici: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
          {k.kullaniciAdi.substring(0, 2).toUpperCase()}
        </div>
        <div>
          <div className="font-medium text-white">{k.kullaniciAdi}</div>
          <div className="text-sm text-gray-500">{k.kullaniciEmail}</div>
          <div className="text-xs text-gray-400">{k.kullaniciTelefon}</div>
        </div>
      </div>
    ),
    rol: (
      <div>
        <div className="font-semibold text-white">{k.rolAdi}</div>
        <div className="text-sm text-gray-500">{k.rolSeviyesi}</div>
        <div className="text-xs text-gray-400">{k.guvenlikSeviyesi}</div>
      </div>
    ),
    atama: (
      <div>
        <div className="font-medium text-white">{new Date(k.atamaTarihi).toLocaleDateString('tr-TR')}</div>
        <div className="text-sm text-gray-500">→ {new Date(k.bitisTarihi).toLocaleDateString('tr-TR')}</div>
        <div className="text-xs text-gray-400">{k.atanmaYapan}</div>
      </div>
    ),
    yetki: (
      <div>
        <div className="font-semibold text-white">{k.yetkiSayisi}</div>
        <div className="text-sm text-gray-500">yetki</div>
        <div className="text-xs text-gray-400">{k.birimSayisi} birim</div>
      </div>
    ),
    durum: (
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${k.durum === 'Aktif' ? 'bg-green-400' : 'bg-red-400'}`} />
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDurumColor(k.durum)}`}>
          {k.durum}
        </span>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedAtama(k); setIsModalOpen(true); }}>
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
        title="Kullanıcı — Rol Atamaları"
        subtitle="Kim hangi rolle oturum açıyor; geçerlilik tarihleri ve son giriş tek tabloda."
        accentColor="#818cf8"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<Download className="w-4 h-4" />}>
              Dışa aktar
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni Atama
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamAtama}</div>
          <div className="text-sm text-gray-400">Toplam Atama</div>
          <div className="text-lg font-semibold text-blue-400 mt-1">{stats.aktif} aktif</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.toplamYetki}</div>
          <div className="text-sm text-gray-400">Toplam Yetki</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.ortalamaYetki}</div>
          <div className="text-sm text-gray-400">Ortalama Yetki</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.yuksekSeviye}</div>
          <div className="text-sm text-gray-400">Yönetici Seviyesi</div>
        </Card>
        <Card className="bg-gradient-to-br from-red-600/20 to-orange-600/20 border-red-500/30">
          <div className="text-2xl font-bold text-red-400">{stats.pasif}</div>
          <div className="text-sm text-gray-400">Pasif</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Kullanıcı veya rol ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={rolFilter} onChange={(e) => setRolFilter(e.target.value)} options={[{ value: '', label: 'Tüm Roller' }, ...roller.map(r => ({ value: r, label: r }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tüm Durumlar' }, ...durumlar.map(d => ({ value: d, label: d }))]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Rol Atama Detayı" size="lg">
        {selectedAtama && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                {selectedAtama.kullaniciAdi.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedAtama.kullaniciAdi}</h3>
                <p className="text-gray-400">{selectedAtama.kullaniciEmail}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Rol</div><div className="font-medium text-white">{selectedAtama.rolAdi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Seviye</div><div className="font-medium text-white">{selectedAtama.rolSeviyesi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Güvenlik</div><div className="font-medium text-white">{selectedAtama.guvenlikSeviyesi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Durum</div><div className="font-medium text-white">{selectedAtama.durum}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Atama Tarihi</div><div className="font-medium text-white">{new Date(selectedAtama.atamaTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Başlangıç</div><div className="font-medium text-white">{new Date(selectedAtama.baslangicTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Bitiş</div><div className="font-medium text-white">{new Date(selectedAtama.bitisTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Son Giriş</div><div className="font-medium text-white">{new Date(selectedAtama.sonGiris).toLocaleDateString('tr-TR')}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">İletişim Bilgileri</div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-gray-400"><Mail className="w-3 h-3" /> {selectedAtama.kullaniciEmail}</div>
                <div className="flex items-center gap-2 text-sm text-gray-400"><Phone className="w-3 h-3" /> {selectedAtama.kullaniciTelefon}</div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Yetki Bilgileri</div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Yetki Sayısı:</span>
                  <span className="text-white font-medium">{selectedAtama.yetkiSayisi}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Birim Sayısı:</span>
                  <span className="text-white font-medium">{selectedAtama.birimSayisi}</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Atama Bilgileri</div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Atama Nedeni:</span>
                  <span className="text-white font-medium">{selectedAtama.atanmaNedeni}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Atama Yapan:</span>
                  <span className="text-white font-medium">{selectedAtama.atanmaYapan}</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedAtama.notlar}</div>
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
