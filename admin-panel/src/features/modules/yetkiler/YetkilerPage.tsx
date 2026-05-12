import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Shield, Key, Settings, Lock, Unlock, AlertTriangle, CheckCircle, Clock, Activity, Code, Database, Users, FileText, CreditCard, Home, Calendar, BarChart3, Download } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function YetkilerPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [modulFilter, setModulFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedYetki, setSelectedYetki] = useState<any>(null);

  // Yetki tanımlamaları ve sistem modülleri odaklı yetki verileri
  const yetkiData = [
    { 
      id: 1, 
      yetkiAdi: 'Kullanıcı Görüntüleme', 
      yetkiKodu: 'user.view',
      aciklama: 'Kullanıcı listesini görüntüleme',
      modul: 'Kullanıcı Yönetimi',
      altModul: 'Sakinler',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Düşük',
      rolSayisi: 8,
      kullanimSayisi: 156,
      sonKullanim: '2025-01-15 14:30',
      ozellikler: ['Listeleme', 'Filtreleme', 'Arama', 'Detay Görüntüleme'],
      notlar: 'Tüm kullanıcılar tarafından kullanılabilir',
    },
    { 
      id: 2, 
      yetkiAdi: 'Kullanıcı Düzenleme', 
      yetkiKodu: 'user.edit',
      aciklama: 'Kullanıcı bilgilerini düzenleme',
      modul: 'Kullanıcı Yönetimi',
      altModul: 'Sakinler',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Orta',
      rolSayisi: 4,
      kullanimSayisi: 45,
      sonKullanim: '2025-01-15 13:45',
      ozellikler: ['Profil Düzenleme', 'İletişim Bilgileri', 'Şifre Değiştirme'],
      notlar: 'Sadece yetkili kullanıcılar',
    },
    { 
      id: 3, 
      yetkiAdi: 'Kullanıcı Silme', 
      yetkiKodu: 'user.delete',
      aciklama: 'Kullanıcı hesabını silme',
      modul: 'Kullanıcı Yönetimi',
      altModul: 'Sakinler',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Yüksek',
      rolSayisi: 2,
      kullanimSayisi: 8,
      sonKullanim: '2025-01-10 09:15',
      ozellikler: ['Hesap Silme', 'Veri Temizleme', 'Log Kaydı'],
      notlar: 'Sadece admin ve yöneticiler',
    },
    { 
      id: 4, 
      yetkiAdi: 'Mülk Görüntüleme', 
      yetkiKodu: 'property.view',
      aciklama: 'Mülk bilgilerini görüntüleme',
      modul: 'Mülk Yönetimi',
      altModul: 'Birimler',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Düşük',
      rolSayisi: 6,
      kullanimSayisi: 234,
      sonKullanim: '2025-01-15 16:20',
      ozellikler: ['Mülk Listesi', 'Birim Detayı', 'Site Bilgileri'],
      notlar: 'Tüm sakinler ve yöneticiler',
    },
    { 
      id: 5, 
      yetkiAdi: 'Kira Sözleşmesi Oluşturma', 
      yetkiKodu: 'lease.create',
      aciklama: 'Yeni kira sözleşmesi oluşturma',
      modul: 'Finans',
      altModul: 'Kiralamalar',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Yüksek',
      rolSayisi: 3,
      kullanimSayisi: 28,
      sonKullanim: '2025-01-14 11:30',
      ozellikler: ['Sözleşme Oluşturma', 'Ödeme Planı', 'Depozito Hesaplama'],
      notlar: 'Site yöneticileri ve finans ekibi',
    },
    { 
      id: 6, 
      yetkiAdi: 'Ödeme Onayı', 
      yetkiKodu: 'payment.approve',
      aciklama: 'Ödeme işlemlerini onaylama',
      modul: 'Finans',
      altModul: 'Ödemeler',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Yüksek',
      rolSayisi: 2,
      kullanimSayisi: 67,
      sonKullanim: '2025-01-15 10:45',
      ozellikler: ['Ödeme Onayı', 'Banka Entegrasyonu', 'Raporlama'],
      notlar: 'Finans yöneticileri',
    },
    { 
      id: 7, 
      yetkiAdi: 'Rapor Oluşturma', 
      yetkiKodu: 'report.create',
      aciklama: 'Sistem raporları oluşturma',
      modul: 'Raporlama',
      altModul: 'Genel Raporlar',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Orta',
      rolSayisi: 5,
      kullanimSayisi: 89,
      sonKullanim: '2025-01-15 15:00',
      ozellikler: ['Excel İndirme', 'PDF Oluşturma', 'Grafikler', 'Filtreleme'],
      notlar: 'Yönetici ve uzman kullanıcılar',
    },
    { 
      id: 8, 
      yetkiAdi: 'Erişim Kartı Yönetimi', 
      yetkiKodu: 'accesscard.manage',
      aciklama: 'Erişim kartlarını yönetme',
      modul: 'Güvenlik',
      altModul: 'Erişim Kontrolü',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Yüksek',
      rolSayisi: 3,
      kullanimSayisi: 34,
      sonKullanim: '2025-01-15 08:30',
      ozellikler: ['Kart Oluşturma', 'Kart Engelleme', 'Geçiş Logları'],
      notlar: 'Güvenlik ekibi',
    },
    { 
      id: 9, 
      yetkiAdi: 'Ziyaretçi Kaydı', 
      yetkiKodu: 'visitor.register',
      aciklama: 'Ziyaretçi kaydı oluşturma',
      modul: 'Güvenlik',
      altModul: 'Ziyaretçi Yönetimi',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Düşük',
      rolSayisi: 7,
      kullanimSayisi: 156,
      sonKullanim: '2025-01-15 17:15',
      ozellikler: ['Ziyaretçi Kaydı', 'Çıkış İşlemi', 'Geçiş Kartı'],
      notlar: 'Güvenlik ve resepsiyon',
    },
    { 
      id: 10, 
      yetkiAdi: 'Bakım Planlama', 
      yetkiKodu: 'maintenance.plan',
      aciklama: 'Bakım işlerini planlama',
      modul: 'Teknik Servis',
      altModul: 'Bakım Yönetimi',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Orta',
      rolSayisi: 4,
      kullanimSayisi: 23,
      sonKullanim: '2025-01-14 14:20',
      ozellikler: ['Bakım Planı', 'Personel Atama', 'Malzeme Talebi'],
      notlar: 'Teknik servis ekibi',
    },
    { 
      id: 11, 
      yetkiAdi: 'Sistem Ayarları', 
      yetkiKodu: 'system.settings',
      aciklama: 'Sistem genel ayarları',
      modul: 'Sistem',
      altModul: 'Yapılandırma',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Maximum',
      rolSayisi: 1,
      kullanimSayisi: 12,
      sonKullanim: '2025-01-12 09:00',
      ozellikler: ['Genel Ayarlar', 'Veritabanı', 'Yedekleme', 'Güvenlik'],
      notlar: 'Sadece Super Admin',
    },
    { 
      id: 12, 
      yetkiAdi: 'Denetim Logları', 
      yetkiKodu: 'audit.logs',
      aciklama: 'Sistem denetim logları',
      modul: 'Sistem',
      altModul: 'Denetim',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Very High',
      rolSayisi: 2,
      kullanimSayisi: 45,
      sonKullanim: '2025-01-15 18:00',
      ozellikler: ['Log Görüntüleme', 'Filtreleme', 'Dışa Aktarma', 'Analiz'],
      notlar: 'Admin ve denetçiler',
    },
    { 
      id: 13, 
      yetkiAdi: 'Anket Oluşturma', 
      yetkiKodu: 'survey.create',
      aciklama: 'Yeni anket oluşturma',
      modul: 'Sosyal',
      altModul: 'Anketler',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Orta',
      rolSayisi: 3,
      kullanimSayisi: 18,
      sonKullanim: '2025-01-13 12:30',
      ozellikler: ['Anket Oluşturma', 'Soru Ekleme', 'Yayınlama', 'Sonuçlar'],
      notlar: 'İK ve yöneticiler',
    },
    { 
      id: 14, 
      yetkiAdi: 'IoT Cihaz Yönetimi', 
      yetkiKodu: 'iot.manage',
      aciklama: 'IoT cihazlarını yönetme',
      modul: 'Teknoloji',
      altModul: 'IoT Sistemleri',
      durum: 'Aktif',
      guvenlikSeviyesi: 'Yüksek',
      rolSayisi: 2,
      kullanimSayisi: 29,
      sonKullanim: '2025-01-15 13:15',
      ozellikler: ['Cihaz Ekleme', 'Konfigürasyon', 'İzleme', 'Uyarılar'],
      notlar: 'Teknik servis ve sistem yöneticileri',
    },
    { 
      id: 15, 
      yetkiAdi: 'Veri Silme', 
      yetkiKodu: 'data.delete',
      aciklama: 'Veri kalıcı olarak silme',
      modul: 'Sistem',
      altModul: 'Veri Yönetimi',
      durum: 'Pasif',
      guvenlikSeviyesi: 'Maximum',
      rolSayisi: 0,
      kullanimSayisi: 0,
      sonKullanim: '2024-12-01 10:00',
      ozellikler: ['Kalıcı Silme', 'Veri Temizleme', 'Log Kaydı'],
      notlar: 'Güvenlik nedeniyle pasif',
    },
  ];

  const filteredData = yetkiData.filter(y => {
    const matchesSearch = y.yetkiAdi.toLowerCase().includes(search.toLowerCase()) ||
                         y.yetkiKodu.toLowerCase().includes(search.toLowerCase()) ||
                         y.aciklama.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || y.durum === durumFilter;
    const matchesModul = !modulFilter || y.modul === modulFilter;
    return matchesSearch && matchesDurum && matchesModul;
  });

  const stats = {
    toplamYetki: yetkiData.length,
    aktif: yetkiData.filter(y => y.durum === 'Aktif').length,
    pasif: yetkiData.filter(y => y.durum === 'Pasif').length,
    toplamKullanim: yetkiData.reduce((acc, y) => acc + y.kullanimSayisi, 0),
    ortalamaKullanim: Math.round(yetkiData.reduce((acc, y) => acc + y.kullanimSayisi, 0) / yetkiData.length),
    maxGuvenlik: yetkiData.filter(y => y.guvenlikSeviyesi === 'Maximum').length,
    yuksekGuvenlik: yetkiData.filter(y => y.guvenlikSeviyesi === 'Yüksek' || y.guvenlikSeviyesi === 'Very High').length,
    modulSayisi: [...new Set(yetkiData.map(y => y.modul))].length,
  };

  const durumlar = ['Aktif', 'Pasif'];
  const moduller = [...new Set(yetkiData.map(y => y.modul))];

  const getDurumColor = (durum: string) => {
    switch (durum) {
      case 'Aktif': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Pasif': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getGuvenlikSeviyesiColor = (seviye: string) => {
    switch (seviye) {
      case 'Maximum': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Very High': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'Yüksek': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Orta': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Düşük': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getModulIcon = (modul: string) => {
    switch (modul) {
      case 'Kullanıcı Yönetimi': return <Users className="w-4 h-4 text-blue-400" />;
      case 'Mülk Yönetimi': return <Home className="w-4 h-4 text-green-400" />;
      case 'Finans': return <CreditCard className="w-4 h-4 text-amber-400" />;
      case 'Raporlama': return <BarChart3 className="w-4 h-4 text-purple-400" />;
      case 'Güvenlik': return <Shield className="w-4 h-4 text-red-400" />;
      case 'Teknik Servis': return <Settings className="w-4 h-4 text-orange-400" />;
      case 'Sistem': return <Database className="w-4 h-4 text-indigo-400" />;
      case 'Sosyal': return <FileText className="w-4 h-4 text-pink-400" />;
      case 'Teknoloji': return <Activity className="w-4 h-4 text-cyan-400" />;
      default: return <Code className="w-4 h-4 text-gray-400" />;
    }
  };

  const columns = [
    { key: 'yetki', title: 'Yetki' },
    { key: 'kod', title: 'Kod' },
    { key: 'modul', title: 'Modül' },
    { key: 'kullanim', title: 'Kullanım' },
    { key: 'guvenlik', title: 'Güvenlik' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(y => ({
    yetki: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
          <Key className="w-5 h-5" />
        </div>
        <div>
          <div className="font-medium text-white">{y.yetkiAdi}</div>
          <div className="text-sm text-gray-500">{y.aciklama}</div>
        </div>
      </div>
    ),
    kod: (
      <div>
        <div className="font-mono text-sm text-blue-400 bg-blue-500/10 px-2 py-1 rounded">{y.yetkiKodu}</div>
        <div className="text-xs text-gray-500 mt-1">{y.altModul}</div>
      </div>
    ),
    modul: (
      <div>
        <div className="flex items-center gap-2">
          {getModulIcon(y.modul)}
          <span className="font-medium text-white">{y.modul}</span>
        </div>
      </div>
    ),
    kullanim: (
      <div>
        <div className="font-semibold text-white">{y.kullanimSayisi}</div>
        <div className="text-sm text-gray-500">{y.rolSayisi} rol</div>
        <div className="text-xs text-gray-400">Son: {new Date(y.sonKullanim).toLocaleDateString('tr-TR')}</div>
      </div>
    ),
    guvenlik: (
      <div>
        <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getGuvenlikSeviyesiColor(y.guvenlikSeviyesi)}`}>
          {y.guvenlikSeviyesi}
        </div>
      </div>
    ),
    durum: (
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${y.durum === 'Aktif' ? 'bg-green-400' : 'bg-red-400'}`} />
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDurumColor(y.durum)}`}>
          {y.durum}
        </span>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedYetki(y); setIsModalOpen(true); }}>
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
        title="Yetki Yönetimi"
        subtitle="Granüler izin kodları — modül ve güvenlik seviyesiyle filtrelenebilir."
        accentColor="#38bdf8"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<Download className="w-4 h-4" />}>
              Dışa aktar
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni Yetki
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamYetki}</div>
          <div className="text-sm text-gray-400">Toplam Yetki</div>
          <div className="text-lg font-semibold text-blue-400 mt-1">{stats.aktif} aktif</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.toplamKullanim}</div>
          <div className="text-sm text-gray-400">Toplam Kullanım</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.modulSayisi}</div>
          <div className="text-sm text-gray-400">Modül Sayısı</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.yuksekGuvenlik}</div>
          <div className="text-sm text-gray-400">Yüksek Güvenlik</div>
        </Card>
        <Card className="bg-gradient-to-br from-red-600/20 to-orange-600/20 border-red-500/30">
          <div className="text-2xl font-bold text-red-400">{stats.maxGuvenlik}</div>
          <div className="text-sm text-gray-400">Maximum</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Yetki ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={modulFilter} onChange={(e) => setModulFilter(e.target.value)} options={[{ value: '', label: 'Tüm Modüller' }, ...moduller.map(m => ({ value: m, label: m }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tüm Durumlar' }, ...durumlar.map(d => ({ value: d, label: d }))]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Yetki Detayı" size="lg">
        {selectedYetki && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl">
                <Key className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedYetki.yetkiAdi}</h3>
                <p className="text-gray-400">{selectedYetki.aciklama}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Yetki Kodu</div><div className="font-medium text-white">{selectedYetki.yetkiKodu}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Modül</div><div className="font-medium text-white">{selectedYetki.modul}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Alt Modül</div><div className="font-medium text-white">{selectedYetki.altModul}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Durum</div><div className="font-medium text-white">{selectedYetki.durum}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Güvenlik Seviyesi</div><div className="font-medium text-white">{selectedYetki.guvenlikSeviyesi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Rol Sayısı</div><div className="font-medium text-white">{selectedYetki.rolSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kullanım Sayısı</div><div className="font-medium text-white">{selectedYetki.kullanimSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Son Kullanım</div><div className="font-medium text-white">{new Date(selectedYetki.sonKullanim).toLocaleDateString('tr-TR')}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Özellikler</div>
              <div className="flex flex-wrap gap-2">
                {selectedYetki.ozellikler.map((ozellik: string, index: number) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Settings className="w-3 h-3 mr-1" />
                    {ozellik}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedYetki.notlar}</div>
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
