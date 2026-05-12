import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Activity, CheckCircle, XCircle, AlertTriangle, FileText, BarChart3, Target, Send, PlayCircle, PauseCircle, Clock, TrendingUp, MapPin, Calendar, Settings, Wifi, WifiOff, Thermometer, Droplets, Lightbulb, Router, Battery, Cpu, Globe, Shield, Bell, BellOff, AlertCircle, Info, User } from 'lucide-react';

export default function IotUyarilariPage() {
  const [search, setSearch] = useState('');
  const [seviyeFilter, setSeviyeFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUyari, setSelectedUyari] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const uyariData = [
    { id: 1, cihaz: 'IOT-TEMP-A1', seviye: 'Yüksek', mesaj: 'Eşik üstü sıcaklık', tarih: '2025-05-12 07:12', atanmis: 'Teknik', durum: 'Açık', lokasyon: 'A blok çatı', deger: '42.5°C', esik: '40°C', sure: '2 saat 15 dk', notlar: 'Sıcaklık sensörü alarm' },
    { id: 2, cihaz: 'IOT-HUM-HAV', seviye: 'Orta', mesaj: 'Nem sensör gecikmesi', tarih: '2025-05-11 04:12', atanmis: 'Havuz Ltd.', durum: 'İnceleniyor', lokasyon: 'Havuz mühendisliği', deger: '85%', esik: '80%', sure: '45 dk', notlar: 'Sensör yanıt vermiyor' },
    { id: 3, cihaz: 'IOT-LUX-GIR', seviye: 'Kritik', mesaj: 'Bağlantı kopması', tarih: '2025-05-01 11:21', atanmis: 'Teknik', durum: 'Çözüldü', lokasyon: 'Ana giriş', deger: '0%', esik: '10%', sure: '3 gün', notlar: 'Cihaz değiştirildi' },
    { id: 4, cihaz: 'IOT-MOTION-C1', seviye: 'Düşük', mesaj: 'Hareket algılandı', tarih: '2025-05-12 08:30', atanmis: 'Güvenlik', durum: 'Açık', lokasyon: 'C blok koridor', deger: 'Hareket', esik: 'Hareket', sure: '5 dk', notlar: 'Normal hareket algılama' },
    { id: 5, cihaz: 'IOT-DOOR-A1', seviye: 'Orta', mesaj: 'Kapı açık', tarih: '2025-05-12 07:45', atanmis: 'Güvenlik', durum: 'Açık', lokasyon: 'A blok giriş', deger: 'Açık', esik: 'Kapalı', sure: '30 dk', notlar: 'Ana kapı açık bırakılmış' },
    { id: 6, cihaz: 'IOT-SMOKE-D1', seviye: 'Yüksek', mesaj: 'Duman algılandı', tarih: '2025-05-10 14:20', atanmis: 'İtfaiye', durum: 'Çözüldü', lokasyon: 'D blok mutfak', deger: '150 ppm', esik: '100 ppm', sure: '1 saat', notlar: 'Yanlış alarm, temizlendi' },
    { id: 7, cihaz: 'IOT-TEMP-B2', seviye: 'Düşük', mesaj: 'Sıcaklık normal', tarih: '2025-05-12 09:00', atanmis: 'Sistem', durum: 'Çözüldü', lokasyon: 'B blok bodrum', deger: '22°C', esik: '25°C', sure: '15 dk', notlar: 'Normal durum' },
    { id: 8, cihaz: 'IOT-GATE-01', seviye: 'Kritik', mesaj: 'Gateway bağlantısı kesildi', tarih: '2025-05-09 16:45', atanmis: 'Teknik', durum: 'Açık', lokasyon: 'Teknik oda', deger: 'Kapalı', esik: 'Açık', sure: '2 gün', notlar: 'Ana gateway arızalı' },
  ];

  const filteredData = uyariData.filter(uyari => {
    const matchesSearch = uyari.cihaz.toLowerCase().includes(search.toLowerCase()) ||
                         uyari.mesaj.toLowerCase().includes(search.toLowerCase()) ||
                         uyari.lokasyon.toLowerCase().includes(search.toLowerCase());
    const matchesSeviye = !seviyeFilter || uyari.seviye === seviyeFilter;
    const matchesDurum = !durumFilter || uyari.durum === durumFilter;
    return matchesSearch && matchesSeviye && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamUyari: uyariData.length,
    acik: uyariData.filter(u => u.durum === 'Açık').length,
    inceleniyor: uyariData.filter(u => u.durum === 'İnceleniyor').length,
    cozuldu: uyariData.filter(u => u.durum === 'Çözüldü').length,
    kritik: uyariData.filter(u => u.seviye === 'Kritik').length,
    yuksek: uyariData.filter(u => u.seviye === 'Yüksek').length,
    orta: uyariData.filter(u => u.seviye === 'Orta').length,
    dusuk: uyariData.filter(u => u.seviye === 'Düşük').length,
  };

  const seviyeler = [...new Set(uyariData.map(u => u.seviye))];
  const durumlar = [...new Set(uyariData.map(u => u.durum))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'tarih', title: 'Zaman' },
    { key: 'cihaz', title: 'Cihaz' },
    { key: 'seviye', title: 'Seviye' },
    { key: 'mesaj', title: 'Mesaj' },
    { key: 'durum', title: 'Durum' },
    { key: 'atanmis', title: 'Atanan' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const getSeviyeColor = (seviye: string) => {
    switch (seviye) {
      case 'Kritik': return 'text-red-400';
      case 'Yüksek': return 'text-orange-400';
      case 'Orta': return 'text-amber-400';
      case 'Düşük': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };

  const getSeviyeIcon = (seviye: string) => {
    switch (seviye) {
      case 'Kritik': return <AlertTriangle className="w-4 h-4" />;
      case 'Yüksek': return <AlertCircle className="w-4 h-4" />;
      case 'Orta': return <Info className="w-4 h-4" />;
      case 'Düşük': return <Bell className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const tableData = paginatedData.map(uyari => ({
    ...uyari,
    tarih: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <div>
            <div className="text-sm text-white">{uyari.tarih.split(' ')[0]}</div>
            <div className="text-xs text-gray-500">{uyari.tarih.split(' ')[1]}</div>
          </div>
        </div>
        <div className="text-xs text-gray-500 mt-1">{uyari.sure}</div>
      </div>
    ),
    cihaz: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{uyari.cihaz}</div>
        <div className="text-xs text-gray-500 mt-1">{uyari.lokasyon}</div>
      </div>
    ),
    seviye: (
      <Badge 
        variant={
          uyari.seviye === 'Kritik' ? 'error' :
          uyari.seviye === 'Yüksek' ? 'warning' :
          uyari.seviye === 'Orta' ? 'info' :
          'success'
        }
        className={
          uyari.seviye === 'Kritik' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          uyari.seviye === 'Yüksek' ? 'bg-orange-500/20 text-orange-400 border-orange-500/30' :
          uyari.seviye === 'Orta' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
      >
        {getSeviyeIcon(uyari.seviye)}
        <span className="ml-1">{uyari.seviye}</span>
      </Badge>
    ),
    mesaj: (
      <div className="max-w-xs">
        <div className={`font-medium ${getSeviyeColor(uyari.seviye)}`}>{uyari.mesaj}</div>
        <div className="text-xs text-gray-500 mt-1">{uyari.deger} / {uyari.esik}</div>
      </div>
    ),
    durum: (
      <Badge 
        variant={
          uyari.durum === 'Açık' ? 'error' :
          uyari.durum === 'İnceleniyor' ? 'warning' :
          'success'
        }
        className={
          uyari.durum === 'Açık' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          uyari.durum === 'İnceleniyor' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-green-500/20 text-green-400 border-green-500/30'
        }
      >
        {uyari.durum === 'Açık' ? <Bell className="w-3 h-3 mr-1" /> :
         uyari.durum === 'İnceleniyor' ? <Clock className="w-3 h-3 mr-1" /> :
         <CheckCircle className="w-3 h-3 mr-1" />}
        {uyari.durum}
      </Badge>
    ),
    atanmis: (
      <div className="flex items-center gap-2">
        <User className="w-4 h-4 text-gray-400" />
        <span className="text-white">{uyari.atanmis}</span>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedUyari(uyari); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <BarChart3 className="w-4 h-4" />
        </Button>
        {uyari.durum === 'Açık' && (
          <Button variant="ghost" size="sm" className="text-green-400">
            <CheckCircle className="w-4 h-4" />
          </Button>
        )}
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Bell className="w-6 h-6 text-orange-400" />
            IoT Uyarıları
          </h1>
          <p className="text-gray-400 mt-1">Eşik ve bağlantı alarm akışı</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Kural Tanımla
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-orange-600/20 to-red-600/20 border-orange-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
              <Bell className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-400">{stats.toplamUyari}</div>
              <div className="text-sm text-gray-400">Toplam Uyarı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm alarm kayıtları</div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-pink-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.acik}</div>
              <div className="text-sm text-gray-400">Açık</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Aktif uyarılar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.inceleniyor}</div>
              <div className="text-sm text-gray-400">İnceleniyor</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İşlemdeki uyarılar</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.cozuldu}</div>
              <div className="text-sm text-gray-400">Çözüldü</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tamamlanan uyarılar</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Uyarı Seviyeleri" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Kritik</div>
              <div className="text-2xl font-bold text-red-400">{stats.kritik}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Yüksek</div>
              <div className="text-xl font-bold text-orange-400">{stats.yuksek}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Orta</div>
              <div className="text-xl font-bold text-amber-400">{stats.orta}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Düşük</div>
              <div className="text-xl font-bold text-blue-400">{stats.dusuk}</div>
            </div>
          </div>
        </Card>

        <Card title="Durum Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {durumlar.map(durum => {
              const durumUyarilari = uyariData.filter(u => u.durum === durum);
              const kritikSayisi = durumUyarilari.filter(u => u.seviye === 'Kritik').length;
              
              return (
                <div key={durum} className="bg-gray-800/50 rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-medium flex items-center gap-2">
                      {durum === 'Açık' ? <Bell className="w-4 h-4 text-red-400" /> :
                       durum === 'İnceleniyor' ? <Clock className="w-4 h-4 text-amber-400" /> :
                       <CheckCircle className="w-4 h-4 text-green-400" />}
                      {durum}
                    </span>
                    <span className="text-gray-400 text-sm">{durumUyarilari.length} uyarı</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-gray-500">Toplam</div>
                      <div className="text-blue-400">{durumUyarilari.length} uyarı</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Kritik</div>
                      <div className="text-red-400">{kritikSayisi} uyarı</div>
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
              placeholder="Cihaz veya mesaj ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Seviye"
              value={seviyeFilter}
              onChange={(e) => setSeviyeFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Seviyeler' },
                ...seviyeler.map(s => ({ value: s, label: s }))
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="IoT Uyarı Detayı" size="md">
        {selectedUyari && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedUyari.cihaz}</h3>
                <p className="text-gray-400">{selectedUyari.lokasyon}</p>
              </div>
              <Badge 
                variant={
                  selectedUyari.seviye === 'Kritik' ? 'error' :
                  selectedUyari.seviye === 'Yüksek' ? 'warning' :
                  selectedUyari.seviye === 'Orta' ? 'info' :
                  'success'
                }
                className="px-3 py-1"
              >
                {selectedUyari.seviye}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Uyarı Mesajı</div>
                <div className="font-medium text-white mt-1">{selectedUyari.mesaj}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Uyarı Seviyesi</div>
                <div className="font-medium text-white mt-1 flex items-center gap-2">
                  {getSeviyeIcon(selectedUyari.seviye)}
                  {selectedUyari.seviye}
                </div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Mevcut Değer</div>
                <div className="font-medium text-white mt-1">{selectedUyari.deger}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Eşik Değeri</div>
                <div className="font-medium text-white mt-1">{selectedUyari.esik}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Başlangıç Zamanı</div>
                <div className="font-medium text-white mt-1">{selectedUyari.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Süre</div>
                <div className="font-medium text-white mt-1">{selectedUyari.sure}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Atanan Kişi</div>
                <div className="font-medium text-white mt-1">{selectedUyari.atanmis}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Durum</div>
                <div className="font-medium text-white mt-1">
                  <Badge 
                    variant={
                      selectedUyari.durum === 'Açık' ? 'error' :
                      selectedUyari.durum === 'İnceleniyor' ? 'warning' :
                      'success'
                    }
                    className="px-3 py-1"
                  >
                    {selectedUyari.durum}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedUyari.notlar}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="secondary" leftIcon={<BarChart3 className="w-4 h-4" />}>İstatistikler</Button>
              {selectedUyari.durum === 'Açık' && (
                <Button variant="primary" leftIcon={<CheckCircle className="w-4 h-4" />}>Çözümle</Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
