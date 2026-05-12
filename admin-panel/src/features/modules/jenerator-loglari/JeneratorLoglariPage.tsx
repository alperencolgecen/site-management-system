import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Factory, Flame, Gauge, TriangleAlert, Activity, CheckCircle, XCircle, AlertTriangle, FileText, BarChart3, Target, Send, PlayCircle, PauseCircle, Clock, TrendingUp, MapPin, Calendar, Settings, Zap, Thermometer, Battery } from 'lucide-react';

export default function JeneratorLoglariPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const logData = [
    { id: 1, tarih: '2025-05-11 22:30', cihaz: 'JEN-01', calismaDk: 42, yakitLitre: 8.4, yukYuzde: 62, alarm: 'Yok', operator: 'Gece güvenlik', durum: 'Normal', baslamaSaati: '22:30', bitisSaati: '23:12', calismaSebebi: 'Elektrik kesintisi', sıcaklık: 78, basınç: 2.1, devir: 1500, notlar: 'Normal çalışma' },
    { id: 2, tarih: '2025-05-10 19:05', cihaz: 'JEN-01', calismaDk: 18, yakitLitre: 3.1, yukYuzde: 41, alarm: 'Yok', operator: 'Teknik', durum: 'Normal', baslamaSaati: '19:05', bitisSaati: '19:23', calismaSebebi: 'Test çalışması', sıcaklık: 82, basınç: 2.3, devir: 1800, notlar: 'Periyodik test' },
    { id: 3, tarih: '2025-05-09 08:12', cihaz: 'JEN-01', calismaDk: 6, yakitLitre: 1.2, yukYuzde: 88, alarm: 'Yüksek sıcaklık', operator: 'Teknik', durum: 'Uyarı', baslamaSaati: '08:12', bitisSaati: '08:18', calismaSebebi: 'Planlı bakım', sıcaklık: 95, basınç: 2.0, devir: 1600, notlar: 'Sıcaklık alarmı' },
    { id: 4, tarih: '2025-05-08 14:45', cihaz: 'JEN-02', calismaDk: 35, yakitLitre: 7.2, yukYuzde: 55, alarm: 'Yok', operator: 'Bakım', durum: 'Normal', baslamaSaati: '14:45', bitisSaati: '15:20', calismaSebebi: 'Acil durum', sıcaklık: 75, basınç: 2.2, devir: 1450, notlar: 'Acil elektrik kesintisi' },
    { id: 5, tarih: '2025-05-07 10:30', cihaz: 'JEN-02', calismaDk: 25, yakitLitre: 5.1, yukYuzde: 70, alarm: 'Düşük yakıt', operator: 'Teknik', durum: 'Uyarı', baslamaSaati: '10:30', bitisSaati: '10:55', calismaSebebi: 'Yedek güç', sıcaklık: 80, basınç: 2.1, devir: 1550, notlar: 'Yakıt seviyesi düşük' },
    { id: 6, tarih: '2025-05-06 16:20', cihaz: 'JEN-01', calismaDk: 48, yakitLitre: 9.8, yukYuzde: 65, alarm: 'Yok', operator: 'Gece güvenlik', durum: 'Normal', baslamaSaati: '16:20', bitisSaati: '17:08', calismaSebebi: 'Planlı kesinti', sıcaklık: 77, basınç: 2.2, devir: 1480, notlar: 'İletim kesintisi' },
    { id: 7, tarih: '2025-05-05 09:15', cihaz: 'JEN-02', calismaDk: 12, yakitLitre: 2.4, yukYuzde: 45, alarm: 'Yok', operator: 'Bakım', durum: 'Normal', baslamaSaati: '09:15', bitisSaati: '09:27', calismaSebebi: 'Test', sıcaklık: 79, basınç: 2.3, devir: 1650, notlar: 'Aylık test' },
    { id: 8, tarih: '2025-05-04 20:50', cihaz: 'JEN-01', calismaDk: 55, yakitLitre: 11.2, yukYuzde: 80, alarm: 'Yüksek yük', operator: 'Teknik', durum: 'Uyarı', baslamaSaati: '20:50', bitisSaati: '21:45', calismaSebebi: 'Uzun kesinti', sıcaklık: 85, basınç: 2.0, devir: 1700, notlar: 'Yük kapasitesi alarmı' },
  ];

  const filteredData = logData.filter(log => {
    const matchesSearch = log.tarih.toLowerCase().includes(search.toLowerCase()) ||
                         log.operator.toLowerCase().includes(search.toLowerCase()) ||
                         log.cihaz.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || log.durum === durumFilter;
    return matchesSearch && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamKayit: logData.length,
    toplamDakika: logData.reduce((acc, log) => acc + log.calismaDk, 0),
    toplamYakit: logData.reduce((acc, log) => acc + log.yakitLitre, 0),
    toplamAlarm: logData.filter(log => log.alarm !== 'Yok').length,
    normal: logData.filter(log => log.durum === 'Normal').length,
    uyari: logData.filter(log => log.durum === 'Uyarı').length,
    ortalamaCalisma: Math.round(logData.reduce((acc, log) => acc + log.calismaDk, 0) / logData.length),
    ortalamaYakit: (logData.reduce((acc, log) => acc + log.yakitLitre, 0) / logData.length).toFixed(1),
  };

  const durumlar = [...new Set(logData.map(log => log.durum))];
  const cihazlar = [...new Set(logData.map(log => log.cihaz))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'cihaz', title: 'Cihaz' },
    { key: 'sure', title: 'Süre' },
    { key: 'yakit', title: 'Yakıt' },
    { key: 'yuk', title: 'Yük' },
    { key: 'alarm', title: 'Alarm' },
    { key: 'operator', title: 'Operatör' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(log => ({
    ...log,
    tarih: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{log.tarih.split(' ')[0]}</div>
        <div className="text-xs text-gray-500">{log.tarih.split(' ')[1]}</div>
      </div>
    ),
    cihaz: (
      <div className="flex items-center gap-2">
        <Factory className="w-4 h-4 text-gray-400" />
        <span className="text-white">{log.cihaz}</span>
      </div>
    ),
    sure: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-white font-medium">{log.calismaDk} dk</span>
        </div>
        <div className="text-xs text-gray-500 mt-1">{log.baslamaSaati} - {log.bitisSaati}</div>
      </div>
    ),
    yakit: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-gray-400" />
          <span className="text-orange-400 font-medium">{log.yakitLitre} L</span>
        </div>
        <div className="text-xs text-gray-500 mt-1">{((log.yakitLitre / log.calismaDk) * 60).toFixed(1)} L/saat</div>
      </div>
    ),
    yuk: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-gray-400" />
          <span className="text-white font-medium">{log.yukYuzde}%</span>
        </div>
        <div className="text-xs text-gray-500 mt-1">Yük kapasitesi</div>
      </div>
    ),
    alarm: (
      <div className="max-w-xs">
        {log.alarm === 'Yok' ? (
          <span className="text-gray-500 text-sm">—</span>
        ) : (
          <Badge variant="warning" className="bg-amber-500/20 text-amber-400 border-amber-500/30">
            <AlertTriangle className="w-3 h-3 mr-1" />
            {log.alarm}
          </Badge>
        )}
      </div>
    ),
    operator: (
      <div className="flex items-center gap-2">
        <Settings className="w-4 h-4 text-gray-400" />
        <span className="text-white">{log.operator}</span>
      </div>
    ),
    durum: (
      <Badge 
        variant={log.durum === 'Normal' ? 'success' : 'warning'}
        className={
          log.durum === 'Normal' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {log.durum === 'Normal' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         <AlertTriangle className="w-3 h-3 mr-1" />}
        {log.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedLog(log); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <BarChart3 className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Factory className="w-6 h-6 text-orange-400" />
            Jeneratör Logları
          </h1>
          <p className="text-gray-400 mt-1">Çalışma süresi ve yakıt tüketimi yan yana; alarm satırı sade uyarıyla.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Manuel Kayıt
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-orange-600/20 to-red-600/20 border-orange-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
              <Factory className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-400">{stats.toplamKayit}</div>
              <div className="text-sm text-gray-400">Toplam Kayıt</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm loglar</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamDakika}</div>
              <div className="text-sm text-gray-400">Toplam Dakika</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Çalışma süresi</div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-pink-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <Flame className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.toplamYakit.toFixed(1)}</div>
              <div className="text-sm text-gray-400">Yakıt (L)</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Toplam tüketim</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.toplamAlarm}</div>
              <div className="text-sm text-gray-400">Alarm</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Toplam alarm</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Jeneratör Durumları" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Normal</div>
              <div className="text-2xl font-bold text-green-400">{stats.normal}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Uyarı</div>
              <div className="text-xl font-bold text-amber-400">{stats.uyari}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama Çalışma</div>
              <div className="text-xl font-bold text-blue-400">{stats.ortalamaCalisma} dk</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama Yakıt</div>
              <div className="text-xl font-bold text-red-400">{stats.ortalamaYakit} L</div>
            </div>
          </div>
        </Card>

        <Card title="Cihaz Performansı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {cihazlar.map(cihaz => {
              const cihazLogs = logData.filter(log => log.cihaz === cihaz);
              const toplamDakika = cihazLogs.reduce((acc, log) => acc + log.calismaDk, 0);
              const toplamYakit = cihazLogs.reduce((acc, log) => acc + log.yakitLitre, 0);
              const ortalamaYuk = Math.round(cihazLogs.reduce((acc, log) => acc + log.yukYuzde, 0) / cihazLogs.length);
              
              return (
                <div key={cihaz} className="bg-gray-800/50 rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-medium">{cihaz}</span>
                    <span className="text-gray-400 text-sm">{cihazLogs.length} kayıt</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <div className="text-gray-500">Süre</div>
                      <div className="text-blue-400">{toplamDakika} dk</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Yakıt</div>
                      <div className="text-red-400">{toplamYakit.toFixed(1)} L</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Yük</div>
                      <div className="text-green-400">%{ortalamaYuk}</div>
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
              placeholder="Tarih veya operatör ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Jeneratör Log Detayı" size="md">
        {selectedLog && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedLog.cihaz}</h3>
                <p className="text-gray-400">{selectedLog.tarih}</p>
              </div>
              <Badge 
                variant={selectedLog.durum === 'Normal' ? 'success' : 'warning'}
                className="px-3 py-1"
              >
                {selectedLog.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Çalışma Süresi</div>
                <div className="font-medium text-white mt-1">{selectedLog.calismaDk} dakika</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Yakıt Tüketimi</div>
                <div className="font-medium text-white mt-1">{selectedLog.yakitLitre} litre</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Yük Kapasitesi</div>
                <div className="font-medium text-white mt-1">%{selectedLog.yukYuzde}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Operatör</div>
                <div className="font-medium text-white mt-1">{selectedLog.operator}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Başlangıç</div>
                <div className="font-medium text-white mt-1">{selectedLog.baslamaSaati}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Bitiş</div>
                <div className="font-medium text-white mt-1">{selectedLog.bitisSaati}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Sıcaklık</div>
                <div className="font-medium text-white mt-1">{selectedLog.sıcaklık}°C</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Basınç</div>
                <div className="font-medium text-white mt-1">{selectedLog.basınç} bar</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Çalışma Sebebi</div>
                <div className="text-white">{selectedLog.calismaSebebi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Devir</div>
                <div className="text-white">{selectedLog.devir} RPM</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Alarm Durumu</div>
              <div className="text-white">{selectedLog.alarm === 'Yok' ? 'Alarm yok' : selectedLog.alarm}</div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedLog.notlar}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="secondary" leftIcon={<BarChart3 className="w-4 h-4" />}>Performans Grafiği</Button>
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
