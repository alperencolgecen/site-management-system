import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Shield, Globe, Clock, Activity, AlertTriangle, CheckCircle, XCircle, Wifi, Server, Smartphone, Monitor } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function IpBeyazListePage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIp, setSelectedIp] = useState<any>(null);

  const ipData = [
    { id: 1, ip: '192.168.1.1', aciklama: 'Yönetici Bilgisayarı', tip: 'Bilgisayar', durum: 'Aktif', sonErisim: '15.01.2024 14:23', erisimSayisi: 1247, olusturan: 'Admin', olusturma: '01.01.2024', aciklamaDetay: 'Site yöneticisinin ofis bilgisayarı' },
    { id: 2, ip: '192.168.1.45', aciklama: 'Sistem Sunucusu', tip: 'Sunucu', durum: 'Aktif', sonErisim: '15.01.2024 14:25', erisimSayisi: 8954, olusturan: 'IT Admin', olusturma: '15.12.2023', aciklamaDetay: 'Ana veritabanı sunucusu' },
    { id: 3, ip: '192.168.1.100', aciklama: 'Güvenlik Kamerası', tip: 'IoT', durum: 'Aktif', sonErisim: '15.01.2024 14:20', erisimSayisi: 2418, olusturan: 'Teknik', olusturma: '20.11.2023', aciklamaDetay: 'Giriş güvenlik kamerası sistemi' },
    { id: 4, ip: '10.0.0.25', aciklama: 'Misafir Wi-Fi', tip: 'Ağ', durum: 'Aktif', sonErisim: '15.01.2024 13:45', erisimSayisi: 342, olusturan: 'Admin', olusturma: '05.01.2024', aciklamaDetay: 'Misafirler için Wi-Fi erişim noktası' },
    { id: 5, ip: '172.16.0.10', aciklama: 'Mobil Cihaz', tip: 'Mobil', durum: 'Pasif', sonErisim: '14.01.2024 18:30', erisimSayisi: 156, olusturan: 'User', olusturma: '10.01.2024', aciklamaDetay: 'Site yöneticisinin mobil cihazı' },
    { id: 6, ip: '192.168.1.200', aciklama: 'Yazıcı', tip: 'Ağ', durum: 'Aktif', sonErisim: '15.01.2024 11:15', erisimSayisi: 89, olusturan: 'Admin', olusturma: '02.01.2024', aciklamaDetay: 'Ofis yazıcı ve tarayıcı' },
    { id: 7, ip: '192.168.1.50', aciklama: 'NVR Kayıt Cihazı', tip: 'Sunucu', durum: 'Aktif', sonErisim: '15.01.2024 14:22', erisimSayisi: 5678, olusturan: 'Güvenlik', olusturma: '01.12.2023', aciklamaDetay: 'Kamera kayıt cihazı' },
    { id: 8, ip: '192.168.1.88', aciklama: 'Akıllı TV', tip: 'IoT', durum: 'Bakımda', sonErisim: '13.01.2024 16:20', erisimSayisi: 234, olusturan: 'Teknik', olusturma: '25.12.2023', aciklamaDetay: 'Toplantı salonu akıllı TV' },
  ];

  const filteredData = ipData.filter(ip => {
    const matchesSearch = ip.ip.includes(search) || ip.aciklama.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || ip.durum === durumFilter;
    const matchesTip = !tipFilter || ip.tip === tipFilter;
    return matchesSearch && matchesDurum && matchesTip;
  });

  const stats = {
    toplam: ipData.length,
    aktif: ipData.filter(ip => ip.durum === 'Aktif').length,
    pasif: ipData.filter(ip => ip.durum === 'Pasif').length,
    bakimda: ipData.filter(ip => ip.durum === 'Bakımda').length,
    toplamErisim: ipData.reduce((acc, ip) => acc + ip.erisimSayisi, 0),
  };

  const tipler = [...new Set(ipData.map(ip => ip.tip))];

  const getTipIcon = (tip: string) => {
    switch (tip) {
      case 'Bilgisayar': return <Monitor className="w-4 h-4 text-blue-400" />;
      case 'Sunucu': return <Server className="w-4 h-4 text-purple-400" />;
      case 'IoT': return <Wifi className="w-4 h-4 text-green-400" />;
      case 'Ağ': return <Globe className="w-4 h-4 text-cyan-400" />;
      case 'Mobil': return <Smartphone className="w-4 h-4 text-amber-400" />;
      default: return <Shield className="w-4 h-4 text-gray-400" />;
    }
  };

  const getDurumColor = (d: string) => {
    switch (d) {
      case 'Aktif': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Pasif': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'Bakımda': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      default: return 'bg-red-500/20 text-red-400 border-red-500/30';
    }
  };

  const columns = [
    { key: 'ip', title: 'IP Adresi' },
    { key: 'bilgi', title: 'Bilgi' },
    { key: 'istatistik', title: 'İstatistik' },
    { key: 'sonErisim', title: 'Son Erişim' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(ip => ({
    ip: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
          {getTipIcon(ip.tip)}
        </div>
        <div>
          <div className="font-mono font-semibold text-white">{ip.ip}</div>
          <div className="text-xs text-gray-500">{ip.tip}</div>
        </div>
      </div>
    ),
    bilgi: (
      <div>
        <div className="text-white">{ip.aciklama}</div>
        <div className="text-sm text-gray-500">{ip.olusturan} • {ip.olusturma}</div>
      </div>
    ),
    istatistik: (
      <div className="text-sm">
        <div className="text-gray-400 flex items-center gap-1"><Activity className="w-3 h-3" /> {ip.erisimSayisi.toLocaleString()} erişim</div>
        <div className="text-gray-500 text-xs">Toplam</div>
      </div>
    ),
    sonErisim: (
      <div className="text-sm">
        <div className="text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {ip.sonErisim}</div>
        <div className={`text-xs ${
          ip.durum === 'Aktif' ? 'text-green-400' : 
          ip.durum === 'Bakımda' ? 'text-amber-400' : 'text-gray-500'
        }`}>
          {ip.durum === 'Aktif' ? 'Online' : ip.durum === 'Bakımda' ? 'Bakımda' : 'Offline'}
        </div>
      </div>
    ),
    durum: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDurumColor(ip.durum)}`}>
        {ip.durum === 'Aktif' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         ip.durum === 'Bakımda' ? <AlertTriangle className="w-3 h-3 mr-1" /> :
         <XCircle className="w-3 h-3 mr-1" />}
        {ip.durum}
      </span>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedIp(ip); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-red-400">
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-8">
      <ModuleHero
        title="IP Beyaz Liste Yönetimi"
        subtitle="Güvenli IP adreslerini tek bakışta yönetin — ağ erişimini sağlayın."
        accentColor="#6366F1"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<Shield className="w-4 h-4" />}>
              Güvenlik Raporu
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni IP Ekle
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
          <div className="text-3xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam IP</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-3xl font-bold text-green-400">{stats.aktif}</div>
          <div className="text-sm text-gray-400">Aktif</div>
        </Card>
        <Card className="bg-gradient-to-br from-gray-600/20 to-slate-600/20 border-gray-500/30">
          <div className="text-3xl font-bold text-gray-400">{stats.pasif}</div>
          <div className="text-sm text-gray-400">Pasif</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-3xl font-bold text-amber-400">{stats.bakimda}</div>
          <div className="text-sm text-gray-400">Bakımda</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-3xl font-bold text-blue-400">{stats.toplamErisim.toLocaleString()}</div>
          <div className="text-sm text-gray-400">Toplam Erişim</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="IP adresi veya açıklama ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={tipFilter} onChange={(e) => setTipFilter(e.target.value)} options={[{ value: '', label: 'Tüm Tipler' }, ...tipler.map(t => ({ value: t, label: t }))]} className="w-36" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, { value: 'Aktif', label: 'Aktif' }, { value: 'Pasif', label: 'Pasif' }, { value: 'Bakımda', label: 'Bakımda' }]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="IP Detayı" size="md">
        {selectedIp && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
                {getTipIcon(selectedIp.tip)}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedIp.ip}</h3>
                <p className="text-gray-400">{selectedIp.aciklama}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Tip</div><div className="font-medium text-white">{selectedIp.tip}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Durum</div><div className="font-medium text-white">{selectedIp.durum}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Toplam Erişim</div><div className="font-medium text-white">{selectedIp.erisimSayisi.toLocaleString()}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Son Erişim</div><div className="font-medium text-white">{selectedIp.sonErisim}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Ekleyen</div><div className="font-medium text-white">{selectedIp.olusturan}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Oluşturma</div><div className="font-medium text-white">{selectedIp.olusturma}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-1">Detaylı Açıklama</div>
              <div className="text-white">{selectedIp.aciklamaDetay}</div>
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
