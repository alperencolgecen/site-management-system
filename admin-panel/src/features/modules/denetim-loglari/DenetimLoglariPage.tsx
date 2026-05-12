import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Activity, CheckCircle, XCircle, AlertTriangle, FileText, BarChart3, Target, Send, PlayCircle, PauseCircle, Clock, TrendingUp, MapPin, Calendar, Settings, Wifi, WifiOff, Thermometer, Droplets, Lightbulb, Router, Battery, Cpu, Globe, Shield, Bell, BellOff, AlertCircle, Info, User, Users, Monitor, Database, ShieldCheck, Fingerprint, Key, LogOut, FileSearch, Trash, Edit, DownloadCloud, UploadCloud, RefreshCw, EyeOff, DollarSign } from 'lucide-react';

export default function DenetimLoglariPage() {
  const [search, setSearch] = useState('');
  const [modulFilter, setModulFilter] = useState('');
  const [islemFilter, setIslemFilter] = useState('');
  const [sonucFilter, setSonucFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const logData = [
    { id: 1, kullanici: 'admin@site.com', modul: 'Ödemeler', islem: 'DELETE', kayitId: 'pay-992', ip: '10.0.1.12', tarih: '2025-05-12 08:44', sonuc: 'Başarılı', aciklama: 'Ödeme kaydı silindi', userRole: 'Admin', sessionId: 'sess_123456', browser: 'Chrome 125.0', device: 'Windows 11', sure: '2.3s', notlar: 'Kritik işlem' },
    { id: 2, kullanici: 'finans@site.com', modul: 'Giderler', islem: 'UPDATE', kayitId: 'exp-441', ip: '10.0.1.44', tarih: '2025-05-11 17:02', sonuc: 'Başarılı', aciklama: 'Gider kaydı güncellendi', userRole: 'Finans', sessionId: 'sess_789012', browser: 'Firefox 126.0', device: 'MacBook Pro', sure: '1.8s', notlar: 'Normal işlem' },
    { id: 3, kullanici: 'api-service', modul: 'Sakinler', islem: 'EXPORT', kayitId: 'bulk', ip: '10.0.5.2', tarih: '2025-05-11 03:10', sonuc: 'Başarılı', aciklama: 'Toplu veri dışa aktarımı', userRole: 'Service', sessionId: 'api_sess_345', browser: 'API Client', device: 'Server', sure: '45.2s', notlar: 'Otomatik işlem' },
    { id: 4, kullanici: 'guest', modul: 'Auth', islem: 'LOGIN_FAIL', kayitId: '—', ip: '91.44.12.10', tarih: '2025-05-10 23:41', sonuc: 'Başarısız', aciklama: 'Hatalı giriş denemesi', userRole: 'Guest', sessionId: 'failed_678', browser: 'Unknown', device: 'Unknown', sure: '0.5s', notlar: 'Şüpheli IP' },
    { id: 5, kullanici: 'yonetici@site.com', modul: 'Kullanıcılar', islem: 'CREATE', kayitId: 'user-555', ip: '10.0.1.88', tarih: '2025-05-10 15:30', sonuc: 'Başarılı', aciklama: 'Yeni kullanıcı eklendi', userRole: 'Admin', sessionId: 'sess_999111', browser: 'Safari 17.0', device: 'iPhone 15', sure: '3.1s', notlar: 'Yönetici işlemi' },
    { id: 6, kullanici: 'guvenlik@site.com', modul: 'Giriş Kayıtları', islem: 'VIEW', kayitId: 'log-789', ip: '10.0.2.33', tarih: '2025-05-10 12:15', sonuc: 'Başarılı', aciklama: 'Giriş kayıtları görüntülendi', userRole: 'Security', sessionId: 'sess_222333', browser: 'Chrome 125.0', device: 'Windows 10', sure: '1.2s', notlar: 'Normal erişim' },
    { id: 7, kullanici: 'sistem@site.com', modul: 'Yedekleme', islem: 'BACKUP', kayitId: 'backup_20250509', ip: '10.0.5.1', tarih: '2025-05-09 02:00', sonuc: 'Başarılı', aciklama: 'Veritabanı yedeği alındı', userRole: 'System', sessionId: 'auto_backup', browser: 'System Service', device: 'Server', sure: '120.5s', notlar: 'Otomatik yedekleme' },
    { id: 8, kullanici: 'hukuk@site.com', modul: 'Hukuki Takipler', islem: 'UPDATE', kayitId: 'case-123', ip: '10.0.1.99', tarih: '2025-05-08 16:45', sonuc: 'Başarılı', aciklama: 'Hukuki takip güncellendi', userRole: 'Legal', sessionId: 'sess_444555', browser: 'Edge 125.0', device: 'Windows 11', sure: '2.7s', notlar: 'Hassas veri işlemi' },
  ];

  const filteredData = logData.filter(log => {
    const matchesSearch = log.kullanici.toLowerCase().includes(search.toLowerCase()) ||
                         log.modul.toLowerCase().includes(search.toLowerCase()) ||
                         log.ip.toLowerCase().includes(search.toLowerCase()) ||
                         log.kayitId.toLowerCase().includes(search.toLowerCase());
    const matchesModul = !modulFilter || log.modul === modulFilter;
    const matchesIslem = !islemFilter || log.islem === islemFilter;
    const matchesSonuc = !sonucFilter || log.sonuc === sonucFilter;
    return matchesSearch && matchesModul && matchesIslem && matchesSonuc;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamKayit: logData.length,
    basarili: logData.filter(l => l.sonuc === 'Başarılı').length,
    basarisiz: logData.filter(l => l.sonuc === 'Başarısız').length,
    modulCesidi: new Set(logData.map(l => l.modul)).size,
    kritikIslemler: logData.filter(l => ['DELETE', 'CREATE', 'UPDATE'].includes(l.islem)).length,
    authIslemleri: logData.filter(l => l.modul === 'Auth').length,
    apiIslemleri: logData.filter(l => l.userRole === 'Service' || l.userRole === 'System').length,
    ortalamaSure: (logData.reduce((acc, l) => acc + parseFloat(l.sure), 0) / logData.length).toFixed(1),
  };

  const moduller = [...new Set(logData.map(l => l.modul))];
  const islemler = [...new Set(logData.map(l => l.islem))];
  const sonuclar = [...new Set(logData.map(l => l.sonuc))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'tarih', title: 'Zaman' },
    { key: 'kullanici', title: 'İşlem yapan' },
    { key: 'modul', title: 'Modül' },
    { key: 'islem', title: 'İşlem' },
    { key: 'sonuc', title: 'Sonuç' },
    { key: 'ip', title: 'IP' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const getIslemIcon = (islem: string) => {
    switch (islem) {
      case 'DELETE': return <Trash className="w-4 h-4" />;
      case 'UPDATE': return <Edit className="w-4 h-4" />;
      case 'CREATE': return <Plus className="w-4 h-4" />;
      case 'EXPORT': return <DownloadCloud className="w-4 h-4" />;
      case 'LOGIN_FAIL': return <XCircle className="w-4 h-4" />;
      case 'VIEW': return <Eye className="w-4 h-4" />;
      case 'BACKUP': return <Database className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getModulIcon = (modul: string) => {
    switch (modul) {
      case 'Ödemeler': return <DollarSign className="w-4 h-4" />;
      case 'Giderler': return <TrendingUp className="w-4 h-4" />;
      case 'Sakinler': return <Users className="w-4 h-4" />;
      case 'Auth': return <ShieldCheck className="w-4 h-4" />;
      case 'Kullanıcılar': return <User className="w-4 h-4" />;
      case 'Giriş Kayıtları': return <Fingerprint className="w-4 h-4" />;
      case 'Yedekleme': return <Database className="w-4 h-4" />;
      case 'Hukuki Takipler': return <FileText className="w-4 h-4" />;
      default: return <Monitor className="w-4 h-4" />;
    }
  };

  const tableData = paginatedData.map(log => ({
    ...log,
    tarih: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <div>
            <div className="text-sm text-white">{log.tarih.split(' ')[0]}</div>
            <div className="text-xs text-gray-500">{log.tarih.split(' ')[1]}</div>
          </div>
        </div>
        <div className="text-xs text-gray-500 mt-1">{log.sure}</div>
      </div>
    ),
    kullanici: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{log.kullanici}</div>
        <div className="text-xs text-gray-500 mt-1">{log.userRole}</div>
        <div className="text-xs text-blue-400 mt-1">{log.browser}</div>
      </div>
    ),
    modul: (
      <Badge 
        variant="info"
        className="bg-blue-500/20 text-blue-400 border-blue-500/30"
      >
        {getModulIcon(log.modul)}
        <span className="ml-1">{log.modul}</span>
      </Badge>
    ),
    islem: (
      <Badge 
        variant={
          ['DELETE', 'LOGIN_FAIL'].includes(log.islem) ? 'error' :
          ['CREATE', 'UPDATE'].includes(log.islem) ? 'warning' :
          'info'
        }
        className={
          ['DELETE', 'LOGIN_FAIL'].includes(log.islem) ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          ['CREATE', 'UPDATE'].includes(log.islem) ? 'bg-orange-500/20 text-orange-400 border-orange-500/30' :
          'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
      >
        {getIslemIcon(log.islem)}
        <span className="ml-1">{log.islem}</span>
      </Badge>
    ),
    sonuc: (
      <Badge 
        variant={log.sonuc === 'Başarılı' ? 'success' : 'error'}
        className={
          log.sonuc === 'Başarılı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          'bg-red-500/20 text-red-400 border-red-500/30'
        }
      >
        {log.sonuc === 'Başarılı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         <XCircle className="w-3 h-3 mr-1" />}
        {log.sonuc}
      </Badge>
    ),
    ip: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-gray-400" />
          <span className="text-white font-mono text-sm">{log.ip}</span>
        </div>
        <div className="text-xs text-gray-500 mt-1">{log.device}</div>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedLog(log); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <FileText className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-green-400">
          <Download className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-purple-400" />
            Denetim Logları
          </h1>
          <p className="text-gray-400 mt-1">Kritik işlemlerin iz kaydı (salt okunur)</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<RefreshCw className="w-4 h-4" />}>
            Yenile
          </Button>
          <Button variant="primary" leftIcon={<Download className="w-4 h-4" />}>
            Dışa Aktar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">{stats.toplamKayit}</div>
              <div className="text-sm text-gray-400">Toplam Kayıt</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm log kayıtları</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.basarili}</div>
              <div className="text-sm text-gray-400">Başarılı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Başarılı işlemler</div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-pink-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.basarisiz}</div>
              <div className="text-sm text-gray-400">Başarısız</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Başarısız işlemler</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Monitor className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.modulCesidi}</div>
              <div className="text-sm text-gray-400">Modül Çeşidi</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Aktif modüller</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="İşlem Türleri" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Kritik İşlemler</div>
              <div className="text-2xl font-bold text-orange-400">{stats.kritikIslemler}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Auth İşlemleri</div>
              <div className="text-xl font-bold text-purple-400">{stats.authIslemleri}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">API İşlemleri</div>
              <div className="text-xl font-bold text-cyan-400">{stats.apiIslemleri}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama Süre</div>
              <div className="text-xl font-bold text-green-400">{stats.ortalamaSure}s</div>
            </div>
          </div>
        </Card>

        <Card title="Modül Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {moduller.map(modul => {
              const modulLoglari = logData.filter(l => l.modul === modul);
              const basariliSayisi = modulLoglari.filter(l => l.sonuc === 'Başarılı').length;
              
              return (
                <div key={modul} className="bg-gray-800/50 rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-medium flex items-center gap-2">
                      {getModulIcon(modul)}
                      {modul}
                    </span>
                    <span className="text-gray-400 text-sm">{modulLoglari.length} işlem</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-gray-500">Toplam</div>
                      <div className="text-blue-400">{modulLoglari.length} işlem</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Başarılı</div>
                      <div className="text-green-400">{basariliSayisi} işlem</div>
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
              placeholder="Kullanıcı, modül veya IP ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Modül"
              value={modulFilter}
              onChange={(e) => setModulFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Modüller' },
                ...moduller.map(m => ({ value: m, label: m }))
              ]}
              className="w-40"
            />
            <Select
              label="İşlem"
              value={islemFilter}
              onChange={(e) => setIslemFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm İşlemler' },
                ...islemler.map(i => ({ value: i, label: i }))
              ]}
              className="w-40"
            />
            <Select
              label="Sonuç"
              value={sonucFilter}
              onChange={(e) => setSonucFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Sonuçlar' },
                ...sonuclar.map(s => ({ value: s, label: s }))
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Denetim Log Detayı" size="md">
        {selectedLog && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedLog.kayitId}</h3>
                <p className="text-gray-400">{selectedLog.aciklama}</p>
              </div>
              <Badge 
                variant={selectedLog.sonuc === 'Başarılı' ? 'success' : 'error'}
                className="px-3 py-1"
              >
                {selectedLog.sonuc}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">İşlem Yapan</div>
                <div className="font-medium text-white mt-1">{selectedLog.kullanici}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kullanıcı Rolü</div>
                <div className="font-medium text-white mt-1">{selectedLog.userRole}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Modül</div>
                <div className="font-medium text-white mt-1 flex items-center gap-2">
                  {getModulIcon(selectedLog.modul)}
                  {selectedLog.modul}
                </div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">İşlem Türü</div>
                <div className="font-medium text-white mt-1 flex items-center gap-2">
                  {getIslemIcon(selectedLog.islem)}
                  {selectedLog.islem}
                </div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">IP Adresi</div>
                <div className="font-medium text-white mt-1">{selectedLog.ip}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Cihaz</div>
                <div className="font-medium text-white mt-1">{selectedLog.device}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tarayıcı</div>
                <div className="font-medium text-white mt-1">{selectedLog.browser}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Oturum ID</div>
                <div className="font-medium text-white mt-1 font-mono text-xs">{selectedLog.sessionId}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">İşlem Zamanı</div>
                <div className="text-white">{selectedLog.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">İşlem Süresi</div>
                <div className="text-white">{selectedLog.sure}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedLog.notlar}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Detaylı Rapor</Button>
              <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>İndir</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
