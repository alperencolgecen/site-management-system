import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Zap, Plug, ThermometerSnowflake, Power, Activity, CheckCircle, XCircle, AlertTriangle, FileText, BarChart3, Target, Send, PlayCircle, PauseCircle, Clock, TrendingUp, MapPin, Calendar, Settings, Database } from 'lucide-react';

export default function EnerjiSayaclariPage() {
  const [search, setSearch] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSayac, setSelectedSayac] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const sayacData = [
    { id: 1, kod: 'EM-A101', birim: 'A-101', tip: 'Elektrik', seriNo: 'SN-E-99431', sonOkuma: 18432, sonOkumaTarihi: '2025-05-01', durum: 'Aktif', kurulumTarihi: '2023-01-15', marka: 'Siemens', model: 'SITOP', kapasite: '100A', birimFiyati: '0.45 TL/kWh', aylikTuketim: 2450, yillikTuketim: 29400, notlar: 'Düzenli okuma yapılıyor' },
    { id: 2, kod: 'SU-B205', birim: 'B-205', tip: 'Su', seriNo: 'SN-S-22109', sonOkuma: 942, sonOkumaTarihi: '2025-05-01', durum: 'Aktif', kurulumTarihi: '2023-02-20', marka: 'Sensus', model: 'Aquastar', kapasite: '15mm', birimFiyati: '8.50 TL/m³', aylikTuketim: 12, yillikTuketim: 144, notlar: 'Sıfır hatası giderildi' },
    { id: 3, kod: 'DOG-C09', birim: 'Ortak', tip: 'Doğalgaz', seriNo: 'SN-G-77221', sonOkuma: 120884, sonOkumaTarihi: '2025-04-28', durum: 'Kalibrasyon', kurulumTarihi: '2022-11-10', marka: 'Elster', model: 'BK-G4', kapasite: 'G4', birimFiyati: '4.25 TL/m³', aylikTuketim: 85, yillikTuketim: 1020, notlar: 'Kalibrasyon bekleniyor' },
    { id: 4, kod: 'EM-DEP1', birim: 'Depo', tip: 'Elektrik', seriNo: 'SN-E-33211', sonOkuma: 40211, sonOkumaTarihi: '2025-03-01', durum: 'Pasif', kurulumTarihi: '2022-08-05', marka: 'Landis+Gyr', model: 'E230', kapasite: '200A', birimFiyati: '0.45 TL/kWh', aylikTuketim: 0, yillikTuketim: 0, notlar: 'Sayaç değişimi planlanıyor' },
    { id: 5, kod: 'EM-A202', birim: 'A-202', tip: 'Elektrik', seriNo: 'SN-E-44552', sonOkuma: 15678, sonOkumaTarihi: '2025-05-01', durum: 'Aktif', kurulumTarihi: '2023-03-12', marka: 'Siemens', model: 'SITOP', kapasite: '63A', birimFiyati: '0.45 TL/kWh', aylikTuketim: 1890, yillikTuketim: 22680, notlar: 'Normal çalışıyor' },
    { id: 6, kod: 'SU-A301', birim: 'A-301', tip: 'Su', seriNo: 'SN-S-33214', sonOkuma: 756, sonOkumaTarihi: '2025-05-01', durum: 'Aktif', kurulumTarihi: '2023-04-08', marka: 'Sensus', model: 'Aquastar', kapasite: '20mm', birimFiyati: '8.50 TL/m³', aylikTuketim: 8, yillikTuketim: 96, notlar: 'Düşük tüketim' },
    { id: 7, kod: 'DOG-GEN1', birim: 'Jeneratör', tip: 'Doğalgaz', seriNo: 'SN-G-99887', sonOkuma: 45234, sonOkumaTarihi: '2025-05-01', durum: 'Aktif', kurulumTarihi: '2022-12-20', marka: 'Elster', model: 'BK-G4', kapasite: 'G4', birimFiyati: '4.25 TL/m³', aylikTuketim: 120, yillikTuketim: 1440, notlar: 'Jeneratör yakıtı' },
    { id: 8, kod: 'EM-HAVUZ', birim: 'Havuz', tip: 'Elektrik', seriNo: 'SN-E-66778', sonOkuma: 8934, sonOkumaTarihi: '2025-05-01', durum: 'Aktif', kurulumTarihi: '2023-05-25', marka: 'Landis+Gyr', model: 'E230', kapasite: '32A', birimFiyati: '0.45 TL/kWh', aylikTuketim: 450, yillikTuketim: 5400, notlar: 'Havuz pompası' },
  ];

  const filteredData = sayacData.filter(sayac => {
    const matchesSearch = sayac.kod.toLowerCase().includes(search.toLowerCase()) ||
                         sayac.birim.toLowerCase().includes(search.toLowerCase()) ||
                         sayac.seriNo.toLowerCase().includes(search.toLowerCase());
    const matchesTip = !tipFilter || sayac.tip === tipFilter;
    const matchesDurum = !durumFilter || sayac.durum === durumFilter;
    return matchesSearch && matchesTip && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamSayac: sayacData.length,
    aktif: sayacData.filter(s => s.durum === 'Aktif').length,
    pasif: sayacData.filter(s => s.durum === 'Pasif').length,
    kalibrasyon: sayacData.filter(s => s.durum === 'Kalibrasyon').length,
    elektrik: sayacData.filter(s => s.tip === 'Elektrik').length,
    su: sayacData.filter(s => s.tip === 'Su').length,
    dogalgaz: sayacData.filter(s => s.tip === 'Doğalgaz').length,
    toplamTuketim: sayacData.reduce((acc, s) => acc + s.aylikTuketim, 0),
  };

  const tipler = [...new Set(sayacData.map(s => s.tip))];
  const durumlar = [...new Set(sayacData.map(s => s.durum))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'kod', title: 'Kod' },
    { key: 'birim', title: 'Birim' },
    { key: 'tip', title: 'Tip' },
    { key: 'seriNo', title: 'Seri No' },
    { key: 'sonOkuma', title: 'Son Okuma' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(sayac => ({
    ...sayac,
    kod: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{sayac.kod}</div>
        <div className="text-xs text-gray-500 mt-1">{sayac.marka} {sayac.model}</div>
      </div>
    ),
    birim: (
      <div className="flex items-center gap-2">
        <MapPin className="w-4 h-4 text-gray-400" />
        <span className="text-white">{sayac.birim}</span>
      </div>
    ),
    tip: (
      <Badge 
        variant={
          sayac.tip === 'Elektrik' ? 'warning' :
          sayac.tip === 'Su' ? 'info' :
          'success'
        }
        className={
          sayac.tip === 'Elektrik' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          sayac.tip === 'Su' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
          'bg-green-500/20 text-green-400 border-green-500/30'
        }
      >
        {sayac.tip === 'Elektrik' ? <Zap className="w-3 h-3 mr-1" /> :
         sayac.tip === 'Su' ? <ThermometerSnowflake className="w-3 h-3 mr-1" /> :
         <Power className="w-3 h-3 mr-1" />}
        {sayac.tip}
      </Badge>
    ),
    seriNo: (
      <code className="text-xs text-gray-500 bg-gray-800/50 px-2 py-1 rounded">{sayac.seriNo}</code>
    ),
    sonOkuma: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-gray-400" />
          <span className="text-amber-400 font-medium">{sayac.sonOkuma.toLocaleString()}</span>
        </div>
        <div className="text-xs text-gray-500 mt-1">{sayac.sonOkumaTarihi}</div>
      </div>
    ),
    durum: (
      <Badge 
        variant={
          sayac.durum === 'Aktif' ? 'success' :
          sayac.durum === 'Pasif' ? 'error' :
          'warning'
        }
        className={
          sayac.durum === 'Aktif' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          sayac.durum === 'Pasif' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {sayac.durum === 'Aktif' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         sayac.durum === 'Pasif' ? <XCircle className="w-3 h-3 mr-1" /> :
         <AlertTriangle className="w-3 h-3 mr-1" />}
        {sayac.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedSayac(sayac); setIsModalOpen(true); }}>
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
            <Zap className="w-6 h-6 text-amber-400" />
            Enerji Sayaçları
          </h1>
          <p className="text-gray-400 mt-1">Elektrik, su, gaz — seri numarası ve son endeks gri tonlarda.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Sayaç Tanımla
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.toplamSayac}</div>
              <div className="text-sm text-gray-400">Toplam Sayaç</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm sayaçlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Plug className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.aktif}</div>
              <div className="text-sm text-gray-400">Aktif</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Çalışan sayaçlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamTuketim}</div>
              <div className="text-sm text-gray-400">Aylık Tüketim</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Toplam birim</div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Power className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">3</div>
              <div className="text-sm text-gray-400">Enerji Türü</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Farklı tipler</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Sayaç Tipi Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Zap className="w-4 h-4" />Elektrik</span>
                <span className="text-amber-400">{stats.elektrik} sayaç</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" style={{ width: `${(stats.elektrik / stats.toplamSayac) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><ThermometerSnowflake className="w-4 h-4" />Su</span>
                <span className="text-blue-400">{stats.su} sayaç</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.su / stats.toplamSayac) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Power className="w-4 h-4" />Doğalgaz</span>
                <span className="text-green-400">{stats.dogalgaz} sayaç</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.dogalgaz / stats.toplamSayac) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Sayaç Durumları" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Aktif</div>
              <div className="text-2xl font-bold text-green-400">{stats.aktif}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Pasif</div>
              <div className="text-xl font-bold text-red-400">{stats.pasif}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Kalibrasyon</div>
              <div className="text-xl font-bold text-amber-400">{stats.kalibrasyon}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Aktiflik Oranı</div>
              <div className="text-xl font-bold text-purple-400">{((stats.aktif / stats.toplamSayac) * 100).toFixed(1)}%</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Kod, birim veya seri ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Tip"
              value={tipFilter}
              onChange={(e) => setTipFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Tipler' },
                ...tipler.map(t => ({ value: t, label: t }))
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Sayaç Detayı" size="md">
        {selectedSayac && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedSayac.kod}</h3>
                <p className="text-gray-400">{selectedSayac.birim}</p>
              </div>
              <Badge 
                variant={
                  selectedSayac.durum === 'Aktif' ? 'success' :
                  selectedSayac.durum === 'Pasif' ? 'error' :
                  'warning'
                }
                className="px-3 py-1"
              >
                {selectedSayac.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Sayaç Tipi</div>
                <div className="font-medium text-white mt-1">{selectedSayac.tip}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Seri Numarası</div>
                <div className="font-medium text-white mt-1">{selectedSayac.seriNo}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Marka</div>
                <div className="font-medium text-white mt-1">{selectedSayac.marka}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Model</div>
                <div className="font-medium text-white mt-1">{selectedSayac.model}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kapasite</div>
                <div className="font-medium text-white mt-1">{selectedSayac.kapasite}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Birim Fiyatı</div>
                <div className="font-medium text-white mt-1">{selectedSayac.birimFiyati}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kurulum Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedSayac.kurulumTarihi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Son Okuma</div>
                <div className="font-medium text-white mt-1">{selectedSayac.sonOkuma.toLocaleString()}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Aylık Tüketim</div>
                <div className="text-xl font-bold text-amber-400">{selectedSayac.aylikTuketim}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Yıllık Tüketim</div>
                <div className="text-xl font-bold text-blue-400">{selectedSayac.yillikTuketim}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedSayac.notlar}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="secondary" leftIcon={<BarChart3 className="w-4 h-4" />}>Tüketim Grafiği</Button>
              <Button variant="primary" leftIcon={<Settings className="w-4 h-4" />}>Ayarlar</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
