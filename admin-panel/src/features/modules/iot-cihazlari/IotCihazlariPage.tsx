import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Activity, CheckCircle, XCircle, AlertTriangle, FileText, BarChart3, Target, Send, PlayCircle, PauseCircle, Clock, TrendingUp, MapPin, Calendar, Settings, Wifi, WifiOff, Thermometer, Droplets, Lightbulb, Router, Battery, Cpu, Globe, Shield } from 'lucide-react';

export default function IotCihazlariPage() {
  const [search, setSearch] = useState('');
  const [turFilter, setTurFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCihaz, setSelectedCihaz] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const cihazData = [
    { id: 1, cihazId: 'IOT-GATE-01', tur: 'Gateway', lokasyon: 'Teknik oda', firmware: '2.4.1', sonSinyal: '2025-05-12 09:00', durum: 'Çevrimiçi', ipAdresi: '192.168.1.100', macAdresi: 'AA:BB:CC:DD:EE:FF', pilSeviyesi: 100, sinyalGucu: -45, kurulumTarihi: '2024-01-15', sonBakim: '2025-04-01', notlar: 'Ana gateway, stabil çalışıyor' },
    { id: 2, cihazId: 'IOT-TEMP-A1', tur: 'Sıcaklık', lokasyon: 'A blok çatı', firmware: '1.8.0', sonSinyal: '2025-05-12 08:59', durum: 'Çevrimiçi', ipAdresi: '192.168.1.101', macAdresi: 'BB:CC:DD:EE:FF:AA', pilSeviyesi: 85, sinyalGucu: -52, kurulumTarihi: '2024-02-20', sonBakim: '2025-03-15', notlar: 'Dış mekan sensörü' },
    { id: 3, cihazId: 'IOT-HUM-HAV', tur: 'Nem', lokasyon: 'Havuz mühendisliği', firmware: '1.2.2', sonSinyal: '2025-05-11 04:12', durum: 'Uyarı', ipAdresi: '192.168.1.102', macAdresi: 'CC:DD:EE:FF:AA:BB', pilSeviyesi: 25, sinyalGucu: -68, kurulumTarihi: '2024-03-10', sonBakim: '2025-02-01', notlar: 'Pil seviyesi düşük, değişim gerekiyor' },
    { id: 4, cihazId: 'IOT-LUX-GIR', tur: 'Aydınlatma', lokasyon: 'Ana giriş', firmware: '1.0.9', sonSinyal: '2025-05-01 11:20', durum: 'Çevrimdışı', ipAdresi: '192.168.1.103', macAdresi: 'DD:EE:FF:AA:BB:CC', pilSeviyesi: 0, sinyalGucu: -95, kurulumTarihi: '2024-04-05', sonBakim: '2025-01-10', notlar: 'Cihaz yanıt vermiyor, kontrol edilecek' },
    { id: 5, cihazId: 'IOT-TEMP-B2', tur: 'Sıcaklık', lokasyon: 'B blok bodrum', firmware: '1.8.0', sonSinyal: '2025-05-12 09:15', durum: 'Çevrimiçi', ipAdresi: '192.168.1.104', macAdresi: 'EE:FF:AA:BB:CC:DD', pilSeviyesi: 92, sinyalGucu: -48, kurulumTarihi: '2024-05-12', sonBakim: '2025-04-20', notlar: 'Bodram sıcaklık kontrolü' },
    { id: 6, cihazId: 'IOT-DOOR-A1', tur: 'Kapı Sensörü', lokasyon: 'A blok giriş', firmware: '2.1.0', sonSinyal: '2025-05-12 08:45', durum: 'Çevrimiçi', ipAdresi: '192.168.1.105', macAdresi: 'FF:AA:BB:CC:DD:EE', pilSeviyesi: 78, sinyalGucu: -55, kurulumTarihi: '2024-06-18', sonBakim: '2025-05-01', notlar: 'Ana kapı sensörü' },
    { id: 7, cihazId: 'IOT-MOTION-C1', tur: 'Hareket', lokasyon: 'C blok koridor', firmware: '1.5.3', sonSinyal: '2025-05-12 09:30', durum: 'Çevrimiçi', ipAdresi: '192.168.1.106', macAdresi: 'AA:BB:CC:DD:EE:01', pilSeviyesi: 65, sinyalGucu: -50, kurulumTarihi: '2024-07-22', sonBakim: '2025-04-15', notlar: 'Hareket algılama sensörü' },
    { id: 8, cihazId: 'IOT-SMOKE-D1', tur: 'Duman', lokasyon: 'D blok mutfak', firmware: '2.0.1', sonSinyal: '2025-05-12 09:00', durum: 'Çevrimiçi', ipAdresi: '192.168.1.107', macAdresi: 'BB:CC:DD:EE:FF:02', pilSeviyesi: 88, sinyalGucu: -42, kurulumTarihi: '2024-08-30', sonBakim: '2025-05-05', notlar: 'Duman dedektörü' },
  ];

  const filteredData = cihazData.filter(cihaz => {
    const matchesSearch = cihaz.cihazId.toLowerCase().includes(search.toLowerCase()) ||
                         cihaz.lokasyon.toLowerCase().includes(search.toLowerCase()) ||
                         cihaz.ipAdresi.toLowerCase().includes(search.toLowerCase());
    const matchesTur = !turFilter || cihaz.tur === turFilter;
    const matchesDurum = !durumFilter || cihaz.durum === durumFilter;
    return matchesSearch && matchesTur && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamCihaz: cihazData.length,
    cevrimici: cihazData.filter(c => c.durum === 'Çevrimiçi').length,
    uyarı: cihazData.filter(c => c.durum === 'Uyarı').length,
    cevrimdisi: cihazData.filter(c => c.durum === 'Çevrimdışı').length,
    gateway: cihazData.filter(c => c.tur === 'Gateway').length,
    sensor: cihazData.filter(c => c.tur !== 'Gateway').length,
    ortalamaPil: Math.round(cihazData.reduce((acc, c) => acc + c.pilSeviyesi, 0) / cihazData.length),
    dusukPil: cihazData.filter(c => c.pilSeviyesi < 30).length,
  };

  const turler = [...new Set(cihazData.map(c => c.tur))];
  const durumlar = [...new Set(cihazData.map(c => c.durum))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'cihazId', title: 'Cihaz ID' },
    { key: 'tur', title: 'Tür' },
    { key: 'lokasyon', title: 'Lokasyon' },
    { key: 'durum', title: 'Durum' },
    { key: 'pil', title: 'Pil' },
    { key: 'sinyal', title: 'Sinyal' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const getCihazIcon = (tur: string) => {
    switch (tur) {
      case 'Gateway': return <Router className="w-4 h-4" />;
      case 'Sıcaklık': return <Thermometer className="w-4 h-4" />;
      case 'Nem': return <Droplets className="w-4 h-4" />;
      case 'Aydınlatma': return <Lightbulb className="w-4 h-4" />;
      case 'Kapı Sensörü': return <Shield className="w-4 h-4" />;
      case 'Hareket': return <Activity className="w-4 h-4" />;
      case 'Duman': return <AlertTriangle className="w-4 h-4" />;
      default: return <Cpu className="w-4 h-4" />;
    }
  };

  const tableData = paginatedData.map(cihaz => ({
    ...cihaz,
    cihazId: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{cihaz.cihazId}</div>
        <div className="text-xs text-gray-500 mt-1">{cihaz.ipAdresi}</div>
        <div className="text-xs text-blue-400 mt-1">{cihaz.macAdresi}</div>
      </div>
    ),
    tur: (
      <Badge 
        variant={cihaz.tur === 'Gateway' ? 'success' : 'info'}
        className={
          cihaz.tur === 'Gateway' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' :
          'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
      >
        {getCihazIcon(cihaz.tur)}
        <span className="ml-1">{cihaz.tur}</span>
      </Badge>
    ),
    lokasyon: (
      <div className="flex items-center gap-2">
        <MapPin className="w-4 h-4 text-gray-400" />
        <span className="text-white">{cihaz.lokasyon}</span>
      </div>
    ),
    durum: (
      <Badge 
        variant={
          cihaz.durum === 'Çevrimiçi' ? 'success' :
          cihaz.durum === 'Uyarı' ? 'warning' :
          'error'
        }
        className={
          cihaz.durum === 'Çevrimiçi' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          cihaz.durum === 'Uyarı' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-red-500/20 text-red-400 border-red-500/30'
        }
      >
        {cihaz.durum === 'Çevrimiçi' ? <Wifi className="w-3 h-3 mr-1" /> :
         cihaz.durum === 'Uyarı' ? <AlertTriangle className="w-3 h-3 mr-1" /> :
         <WifiOff className="w-3 h-3 mr-1" />}
        {cihaz.durum}
      </Badge>
    ),
    pil: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Battery className="w-4 h-4 text-gray-400" />
          <span className={`font-medium ${
            cihaz.pilSeviyesi < 30 ? 'text-red-400' :
            cihaz.pilSeviyesi < 60 ? 'text-amber-400' :
            'text-green-400'
          }`}>
            %{cihaz.pilSeviyesi}
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
          <div 
            className={`h-2 rounded-full ${
              cihaz.pilSeviyesi < 30 ? 'bg-red-500' :
              cihaz.pilSeviyesi < 60 ? 'bg-amber-500' :
              'bg-green-500'
            }`}
            style={{ width: `${cihaz.pilSeviyesi}%` }}
          />
        </div>
      </div>
    ),
    sinyal: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-gray-400" />
          <span className={`font-medium ${
            cihaz.sinyalGucu > -60 ? 'text-green-400' :
            cihaz.sinyalGucu > -80 ? 'text-amber-400' :
            'text-red-400'
          }`}>
            {cihaz.sinyalGucu} dBm
          </span>
        </div>
        <div className="text-xs text-gray-500 mt-1">{cihaz.sonSinyal}</div>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedCihaz(cihaz); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <BarChart3 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-green-400">
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Cpu className="w-6 h-6 text-cyan-400" />
            IoT Cihazları
          </h1>
          <p className="text-gray-400 mt-1">Sensör ve gateway envanteri</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Cihaz Ekle
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 border-cyan-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">{stats.toplamCihaz}</div>
              <div className="text-sm text-gray-400">Toplam Cihaz</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm IoT cihazları</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Wifi className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.cevrimici}</div>
              <div className="text-sm text-gray-400">Çevrimiçi</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Aktif cihazlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.uyarı + stats.cevrimdisi}</div>
              <div className="text-sm text-gray-400">Problemli</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Uyarı + Çevrimdışı</div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Battery className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">%{stats.ortalamaPil}</div>
              <div className="text-sm text-gray-400">Ortalama Pil</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Genel pil seviyesi</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Cihaz Durumları" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Çevrimiçi</div>
              <div className="text-2xl font-bold text-green-400">{stats.cevrimici}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Uyarı</div>
              <div className="text-xl font-bold text-amber-400">{stats.uyarı}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Çevrimdışı</div>
              <div className="text-xl font-bold text-red-400">{stats.cevrimdisi}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Düşük Pil</div>
              <div className="text-xl font-bold text-orange-400">{stats.dusukPil}</div>
            </div>
          </div>
        </Card>

        <Card title="Cihaz Türleri" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {turler.map(tip => {
              const tipCihazlari = cihazData.filter(c => c.tur === tip);
              const aktifCihazlar = tipCihazlari.filter(c => c.durum === 'Çevrimiçi').length;
              
              return (
                <div key={tip} className="bg-gray-800/50 rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-medium flex items-center gap-2">
                      {getCihazIcon(tip)}
                      {tip}
                    </span>
                    <span className="text-gray-400 text-sm">{tipCihazlari.length} cihaz</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-gray-500">Aktif</div>
                      <div className="text-green-400">{aktifCihazlar} cihaz</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Toplam</div>
                      <div className="text-blue-400">{tipCihazlari.length} cihaz</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Cihaz ID veya lokasyon ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Tür"
              value={turFilter}
              onChange={(e) => setTurFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Tipler' },
                ...turler.map(t => ({ value: t, label: t }))
              ]}
              className="w-40"
            />
            <Select
              label="Durum"
              value={durumFilter}
              onChange={(e) => setDurumFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Durumlar' },
                ...durumlar.map(d => ({ value: d, label: d }))
              ]}
              className="w-40"
            />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>
              Filtrele
            </Button>
          </div>
        </div>

        <Table columns={columns} data={tableData} />

        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-800">
          <div className="text-sm text-gray-500">
            Toplam {filteredData.length} kayıttan {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredData.length)} arası gösteriliyor
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>
              Önceki
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <Button key={page} variant={currentPage === page ? 'primary' : 'secondary'} size="sm" onClick={() => setCurrentPage(page)}>
                {page}
              </Button>
            ))}
            <Button variant="secondary" size="sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>
              Sonraki
            </Button>
          </div>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="IoT Cihaz Detayı" size="md">
        {selectedCihaz && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedCihaz.cihazId}</h3>
                <p className="text-gray-400">{selectedCihaz.lokasyon}</p>
              </div>
              <Badge 
                variant={
                  selectedCihaz.durum === 'Çevrimiçi' ? 'success' :
                  selectedCihaz.durum === 'Uyarı' ? 'warning' :
                  'error'
                }
                className="px-3 py-1"
              >
                {selectedCihaz.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Cihaz Türü</div>
                <div className="font-medium text-white mt-1 flex items-center gap-2">
                  {getCihazIcon(selectedCihaz.tur)}
                  {selectedCihaz.tur}
                </div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Firmware</div>
                <div className="font-medium text-white mt-1">{selectedCihaz.firmware}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">IP Adresi</div>
                <div className="font-medium text-white mt-1">{selectedCihaz.ipAdresi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">MAC Adresi</div>
                <div className="font-medium text-white mt-1">{selectedCihaz.macAdresi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Pil Seviyesi</div>
                <div className="font-medium text-white mt-1">%{selectedCihaz.pilSeviyesi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Sinyal Gücü</div>
                <div className="font-medium text-white mt-1">{selectedCihaz.sinyalGucu} dBm</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kurulum Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedCihaz.kurulumTarihi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Son Bakım</div>
                <div className="font-medium text-white mt-1">{selectedCihaz.sonBakim}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Son Sinyal</div>
              <div className="text-white">{selectedCihaz.sonSinyal}</div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedCihaz.notlar}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="secondary" leftIcon={<BarChart3 className="w-4 h-4" />}>İstatistikler</Button>
              <Button variant="primary" leftIcon={<Settings className="w-4 h-4" />}>Ayarlar</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
