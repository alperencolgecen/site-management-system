import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Shield, Users, Key, Settings, Lock, Unlock, Crown, UserCheck, AlertTriangle, CheckCircle, Clock, Activity, Download } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function RollerPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [seviyeFilter, setSeviyeFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRol, setSelectedRol] = useState<any>(null);

  // Rol yönetimi ve yetki seviyeleri odaklı rol verileri
  const rolData = [
    { 
      id: 1, 
      rolAdi: 'Super Admin', 
      aciklama: 'Süper Yönetici - Tüm yetkilere sahip',
      seviye: 'Level 1',
      durum: 'Aktif',
      kullaniciSayisi: 2,
      yetkiSayisi: 45,
      sistemModulleri: ['Tüm Modüller'],
      ozelYetkiler: ['Kullanıcı Yönetimi', 'Rol Yönetimi', 'Sistem Ayarları', 'Veri Silme', 'Yedekleme'],
      olusturulmaTarihi: '2020-01-01',
      sonGuncelleme: '2025-01-10',
      guvenlikSeviyesi: 'Maximum',
      notlar: 'Sistem sahibi rolü',
    },
    { 
      id: 2, 
      rolAdi: 'Site Yöneticisi', 
      aciklama: 'Site genel yönetimi ve operasyon',
      seviye: 'Level 2',
      durum: 'Aktif',
      kullaniciSayisi: 8,
      yetkiSayisi: 38,
      sistemModulleri: ['Sakin Yönetimi', 'Mülk Yönetimi', 'Finans', 'Raporlama', 'Ayarlar'],
      ozelYetkiler: ['Mülk Ekleme', 'Kira Sözleşmesi', 'Ödeme Yönetimi', 'Rapor Oluşturma'],
      olusturulmaTarihi: '2020-01-15',
      sonGuncelleme: '2025-01-08',
      guvenlikSeviyesi: 'Yüksek',
      notlar: 'Site operasyonlarını yönetir',
    },
    { 
      id: 3, 
      rolAdi: 'Finans Yöneticisi', 
      aciklama: 'Finansal işlemler ve muhasebe',
      seviye: 'Level 3',
      durum: 'Aktif',
      kullaniciSayisi: 5,
      yetkiSayisi: 25,
      sistemModulleri: ['Ödemeler', 'Faturalar', 'Raporlama', 'Banka Hesapları'],
      ozelYetkiler: ['Ödeme Onayı', 'Fatura Oluşturma', 'Banka Entegrasyonu', 'Muhasebe Raporları'],
      olusturulmaTarihi: '2020-02-01',
      sonGuncelleme: '2025-01-05',
      guvenlikSeviyesi: 'Yüksek',
      notlar: 'Finansal operasyonları yönetir',
    },
    { 
      id: 4, 
      rolAdi: 'Güvenlik Amiri', 
      aciklama: 'Güvenlik ekibi yönetimi',
      seviye: 'Level 3',
      durum: 'Aktif',
      kullaniciSayisi: 3,
      yetkiSayisi: 22,
      sistemModulleri: ['Güvenlik', 'Devriye', 'Ziyaretçi', 'Erişim Kartları'],
      ozelYetkiler: ['Devriye Planlama', 'Ziyaretçi Onayı', 'Kart Yönetimi', 'Güvenlik Raporları'],
      olusturulmaTarihi: '2020-03-01',
      sonGuncelleme: '2025-01-12',
      guvenlikSeviyesi: 'Yüksek',
      notlar: 'Güvenlik operasyonlarını yönetir',
    },
    { 
      id: 5, 
      rolAdi: 'Teknik Servis', 
      aciklama: 'Bakım ve teknik destek',
      seviye: 'Level 4',
      durum: 'Aktif',
      kullaniciSayisi: 12,
      yetkiSayisi: 18,
      sistemModulleri: ['Bakım', 'Stok', 'Tedarikçiler', 'IoT Cihazları'],
      ozelYetkiler: ['Bakım Planlama', 'Stok Yönetimi', 'Tedarikçi Sözleşmesi', 'Cihaz İzleme'],
      olusturulmaTarihi: '2020-04-01',
      sonGuncelleme: '2025-01-11',
      guvenlikSeviyesi: 'Orta',
      notlar: 'Teknik operasyonları yönetir',
    },
    { 
      id: 6, 
      rolAdi: 'Sakin', 
      aciklama: 'Site sakinleri - standart kullanıcılar',
      seviye: 'Level 5',
      durum: 'Aktif',
      kullaniciSayisi: 156,
      yetkiSayisi: 12,
      sistemModulleri: ['Profil', 'Duyurular', 'Ödemeler', 'Rezervasyonlar'],
      ozelYetkiler: ['Profil Düzenleme', 'Duyuru Görüntüleme', 'Ödeme Yapma', 'Rezervasyon Yapma'],
      olusturulmaTarihi: '2020-05-01',
      sonGuncelleme: '2025-01-09',
      guvenlikSeviyesi: 'Düşük',
      notlar: 'Standart sakin rolü',
    },
    { 
      id: 7, 
      rolAdi: 'Misafir Kullanıcı', 
      aciklama: 'Ziyaretçi ve geçici kullanıcılar',
      seviye: 'Level 6',
      durum: 'Aktif',
      kullaniciSayisi: 45,
      yetkiSayisi: 6,
      sistemModulleri: ['Ziyaretçi Kayıt', 'Duyurular', 'Site Haritası'],
      ozelYetkiler: ['Ziyaretçi Kaydı', 'Duyuru Görüntüleme', 'Site Haritası'],
      olusturulmaTarihi: '2020-06-01',
      sonGuncelleme: '2025-01-07',
      guvenlikSeviyesi: 'Minimum',
      notlar: 'Geçici erişim rolü',
    },
    { 
      id: 8, 
      rolAdi: 'Denetçi', 
      aciklama: 'Sistem denetim ve izleme',
      seviye: 'Level 2',
      durum: 'Aktif',
      kullaniciSayisi: 2,
      yetkiSayisi: 20,
      sistemModulleri: ['Denetim Logları', 'Sistem Ayarları', 'Raporlama'],
      ozelYetkiler: ['Log İnceleme', 'Sistem İzleme', 'Performans Raporları', 'Güvenlik Analizi'],
      olusturulmaTarihi: '2021-01-01',
      sonGuncelleme: '2025-01-13',
      guvenlikSeviyesi: 'Very High',
      notlar: 'Sistem denetimi ve izleme',
    },
    { 
      id: 9, 
      rolAdi: 'Hukuk Danışmanı', 
      aciklama: 'Hukuki işlemler ve yönetim',
      seviye: 'Level 3',
      durum: 'Pasif',
      kullaniciSayisi: 0,
      yetkiSayisi: 15,
      sistemModulleri: ['Hukuki Takipler', 'Avukatlar', 'Sözleşmeler'],
      ozelYetkiler: ['Dava Yönetimi', 'Avukat Atama', 'Sözleşme Hazırlama', 'Hukuk Raporları'],
      olusturulmaTarihi: '2021-02-01',
      sonGuncelleme: '2024-12-15',
      guvenlikSeviyesi: 'Yüksek',
      notlar: 'Hukuki işlemler için özel rol',
    },
    { 
      id: 10, 
      rolAdi: 'İK Yöneticisi', 
      aciklama: 'İnsan kaynakları ve personel yönetimi',
      seviye: 'Level 3',
      durum: 'Aktif',
      kullaniciSayisi: 3,
      yetkiSayisi: 16,
      sistemModulleri: ['Personel', 'İzinler', 'Vardiyalar', 'Anketler'],
      ozelYetkiler: ['Personel Yönetimi', 'İzin Onayı', 'Vardiya Planlama', 'Anket Oluşturma'],
      olusturulmaTarihi: '2021-03-01',
      sonGuncelleme: '2025-01-06',
      guvenlikSeviyesi: 'Yüksek',
      notlar: 'Personel yönetimi ve İK operasyonları',
    },
  ];

  const filteredData = rolData.filter(r => {
    const matchesSearch = r.rolAdi.toLowerCase().includes(search.toLowerCase()) ||
                         r.aciklama.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || r.durum === durumFilter;
    const matchesSeviye = !seviyeFilter || r.seviye === seviyeFilter;
    return matchesSearch && matchesDurum && matchesSeviye;
  });

  const stats = {
    toplamRol: rolData.length,
    aktif: rolData.filter(r => r.durum === 'Aktif').length,
    pasif: rolData.filter(r => r.durum === 'Pasif').length,
    toplamKullanici: rolData.reduce((acc, r) => acc + r.kullaniciSayisi, 0),
    ortalamaYetki: Math.round(rolData.reduce((acc, r) => acc + r.yetkiSayisi, 0) / rolData.length),
    maxYetki: Math.max(...rolData.map(r => r.yetkiSayisi)),
    minYetki: Math.min(...rolData.map(r => r.yetkiSayisi)),
    seviye1: rolData.filter(r => r.seviye === 'Level 1').length,
    seviye2: rolData.filter(r => r.seviye === 'Level 2').length,
    seviye3: rolData.filter(r => r.seviye === 'Level 3').length,
  };

  const durumlar = ['Aktif', 'Pasif'];
  const seviyeler = [...new Set(rolData.map(r => r.seviye))];

  const getDurumColor = (durum: string) => {
    switch (durum) {
      case 'Aktif': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Pasif': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getSeviyeColor = (seviye: string) => {
    switch (seviye) {
      case 'Level 1': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Level 2': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Level 3': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Level 4': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Level 5': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'Level 6': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getSeviyeIcon = (seviye: string) => {
    switch (seviye) {
      case 'Level 1': return <Crown className="w-4 h-4 text-purple-400" />;
      case 'Level 2': return <Shield className="w-4 h-4 text-blue-400" />;
      case 'Level 3': return <UserCheck className="w-4 h-4 text-green-400" />;
      case 'Level 4': return <Settings className="w-4 h-4 text-amber-400" />;
      case 'Level 5': return <Users className="w-4 h-4 text-orange-400" />;
      case 'Level 6': return <Lock className="w-4 h-4 text-gray-400" />;
      default: return <Key className="w-4 h-4 text-gray-400" />;
    }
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
    { key: 'rol', title: 'Rol' },
    { key: 'kullanici', title: 'Kullanıcı' },
    { key: 'yetki', title: 'Yetki' },
    { key: 'seviye', title: 'Seviye' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(r => ({
    rol: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-semibold">
          {getSeviyeIcon(r.seviye)}
        </div>
        <div>
          <div className="font-medium text-white">{r.rolAdi}</div>
          <div className="text-sm text-gray-500">{r.aciklama}</div>
        </div>
      </div>
    ),
    kullanici: (
      <div>
        <div className="font-semibold text-white">{r.kullaniciSayisi}</div>
        <div className="text-sm text-gray-500">kullanıcı</div>
        <div className="text-xs text-gray-400">Son güncelleme: {new Date(r.sonGuncelleme).toLocaleDateString('tr-TR')}</div>
      </div>
    ),
    yetki: (
      <div>
        <div className="font-semibold text-white">{r.yetkiSayisi}</div>
        <div className="text-sm text-gray-500">yetki</div>
        <div className="text-xs text-gray-400">{r.sistemModulleri.length} modül</div>
      </div>
    ),
    seviye: (
      <div>
        <div className="flex items-center gap-2 mb-1">
          {getSeviyeIcon(r.seviye)}
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSeviyeColor(r.seviye)}`}>
            {r.seviye}
          </span>
        </div>
        <div className="text-xs text-gray-500">Güvenlik: {r.guvenlikSeviyesi}</div>
      </div>
    ),
    durum: (
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${r.durum === 'Aktif' ? 'bg-green-400' : 'bg-red-400'}`} />
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDurumColor(r.durum)}`}>
          {r.durum}
        </span>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedRol(r); setIsModalOpen(true); }}>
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
        title="Rol Yönetimi"
        subtitle="Kim hangi modülde işlem yapabilir — rolleri tek bakışta dengeleyin."
        accentColor="#c084fc"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<Download className="w-4 h-4" />}>
              Dışa aktar
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni Rol
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamRol}</div>
          <div className="text-sm text-gray-400">Toplam Rol</div>
          <div className="text-lg font-semibold text-purple-400 mt-1">{stats.aktif} aktif</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-blue-400">{stats.toplamKullanici}</div>
          <div className="text-sm text-gray-400">Toplam Kullanıcı</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.ortalamaYetki}</div>
          <div className="text-sm text-gray-400">Ortalama Yetki</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.seviye1 + stats.seviye2}</div>
          <div className="text-sm text-gray-400">Yönetici Rolü</div>
        </Card>
        <Card className="bg-gradient-to-br from-red-600/20 to-orange-600/20 border-red-500/30">
          <div className="text-2xl font-bold text-red-400">{stats.pasif}</div>
          <div className="text-sm text-gray-400">Pasif Rol</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Rol ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={seviyeFilter} onChange={(e) => setSeviyeFilter(e.target.value)} options={[{ value: '', label: 'Tüm Seviyeler' }, ...seviyeler.map(s => ({ value: s, label: s }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tüm Durumlar' }, ...durumlar.map(d => ({ value: d, label: d }))]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Rol Detayı" size="lg">
        {selectedRol && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white text-2xl">
                {getSeviyeIcon(selectedRol.seviye)}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedRol.rolAdi}</h3>
                <p className="text-gray-400">{selectedRol.aciklama}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Seviye</div><div className="font-medium text-white">{selectedRol.seviye}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Durum</div><div className="font-medium text-white">{selectedRol.durum}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kullanıcı Sayısı</div><div className="font-medium text-white">{selectedRol.kullaniciSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Yetki Sayısı</div><div className="font-medium text-white">{selectedRol.yetkiSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Güvenlik Seviyesi</div><div className="font-medium text-white">{selectedRol.guvenlikSeviyesi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Oluşturulma</div><div className="font-medium text-white">{new Date(selectedRol.olusturulmaTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Son Güncelleme</div><div className="font-medium text-white">{new Date(selectedRol.sonGuncelleme).toLocaleDateString('tr-TR')}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Sistem Modülleri</div>
              <div className="flex flex-wrap gap-2">
                {selectedRol.sistemModulleri.map((modul: string, index: number) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Settings className="w-3 h-3 mr-1" />
                    {modul}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Özel Yetkiler</div>
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {selectedRol.ozelYetkiler.map((yetki: string, index: number) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-400">
                    <Key className="w-3 h-3" />
                    {yetki}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedRol.notlar}</div>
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
