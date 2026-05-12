import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Shield, ShieldCheck, ShieldOff, AlertTriangle, Activity, User, Globe, Clock, Fingerprint, Lock, Unlock, Key, Database, Wifi, Monitor, Smartphone, Terminal, FileText, TrendingUp, TrendingDown } from 'lucide-react';

export default function KimlikLoglariPage() {
  const [search, setSearch] = useState('');
  const [islemFilter, setIslemFilter] = useState('');
  const [sonucFilter, setSonucFilter] = useState('');
  const [riskFilter, setRiskFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi kimlik log verileri
  const kimlikLogData = [
    { id: 1, kullanici: 'admin@site.com', ip: '185.22.14.90', islem: 'Giriş', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0', tarih: '2025-05-12 09:14:23', sonuc: 'Başarılı', risk: 'Düşük', konum: 'İstanbul, Türkiye', cihaz: 'Windows Desktop', session: 'sess_abc123', detay: 'Normal giriş' },
    { id: 2, kullanici: 'finans@site.com', ip: '185.22.14.91', islem: 'Şifre sıfırlama', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0', tarih: '2025-05-12 08:02:15', sonuc: 'Başarılı', risk: 'Orta', konum: 'İstanbul, Türkiye', cihaz: 'Windows Desktop', session: 'sess_def456', detay: 'E-posta doğrulaması ile' },
    { id: 3, kullanici: 'unknown', ip: '91.44.12.10', islem: 'Giriş', userAgent: 'curl/7.68.0', tarih: '2025-05-11 23:41:32', sonuc: 'Başarısız', risk: 'Yüksek', konum: 'Moskova, Rusya', cihaz: 'Terminal/CLI', session: '-', detay: '3 başarısız deneme' },
    { id: 4, kullanici: 'guvenlik@site.com', ip: '10.0.4.12', islem: 'API anahtarı yenileme', userAgent: 'Internal Service', tarih: '2025-05-11 18:30:45', sonuc: 'Başarılı', risk: 'Düşük', konum: 'Local Network', cihaz: 'Server', session: 'internal_api', detay: 'Otomatik yenileme' },
    { id: 5, kullanici: 'user@site.com', ip: '212.154.5.88', islem: 'Çıkış', userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) Safari/605.1.15', tarih: '2025-05-11 16:22:10', sonuc: 'Başarılı', risk: 'Düşük', konum: 'Ankara, Türkiye', cihaz: 'iPhone', session: 'sess_ghi789', detay: 'Normal çıkış' },
    { id: 6, kullanici: 'admin@site.com', ip: '185.22.14.90', islem: 'Parola değiştirme', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0', tarih: '2025-05-11 14:15:33', sonuc: 'Başarılı', risk: 'Orta', konum: 'İstanbul, Türkiye', cihaz: 'Windows Desktop', session: 'sess_abc123', detay: 'Güvenlik gereksinimi' },
    { id: 7, kullanici: 'unknown', ip: '192.168.1.100', islem: 'Giriş', userAgent: 'Mozilla/5.0 (Android 13) Chrome/120.0', tarih: '2025-05-11 12:08:22', sonuc: 'Başarısız', risk: 'Orta', konum: 'Local Network', cihaz: 'Android', session: '-', detay: 'Yanlış parola' },
    { id: 8, kullanici: 'manager@site.com', ip: '88.217.182.45', islem: 'İki faktör doğrulama', userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/537.36', tarih: '2025-05-11 10:45:18', sonuc: 'Başarılı', risk: 'Düşük', konum: 'İzmir, Türkiye', cihaz: 'MacBook', session: 'sess_jkl012', detay: 'SMS ile doğrulama' },
  ];

  // Filtreleme
  const filteredData = kimlikLogData.filter(log => {
    const matchesSearch = log.kullanici.toLowerCase().includes(search.toLowerCase()) ||
                         log.ip.includes(search) ||
                         log.islem.toLowerCase().includes(search.toLowerCase());
    const matchesIslem = !islemFilter || log.islem === islemFilter;
    const matchesSonuc = !sonucFilter || log.sonuc === sonucFilter;
    const matchesRisk = !riskFilter || log.risk === riskFilter;
    return matchesSearch && matchesIslem && matchesSonuc && matchesRisk;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamOlay: kimlikLogData.length,
    basarili: kimlikLogData.filter(l => l.sonuc === 'Başarılı').length,
    basarisiz: kimlikLogData.filter(l => l.sonuc === 'Başarısız').length,
    yuksekRisk: kimlikLogData.filter(l => l.risk === 'Yüksek').length,
    ortaRisk: kimlikLogData.filter(l => l.risk === 'Orta').length,
    dusukRisk: kimlikLogData.filter(l => l.risk === 'Düşük').length,
    benzersizIP: new Set(kimlikLogData.map(l => l.ip)).size,
    benzersizKullanici: new Set(kimlikLogData.map(l => l.kullanici)).size,
  };

  const islemler = [...new Set(kimlikLogData.map(l => l.islem))];
  const sonuclar = [...new Set(kimlikLogData.map(l => l.sonuc))];
  const riskSeviyeleri = [...new Set(kimlikLogData.map(l => l.risk))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'tarih', title: 'Tarih/Saat' },
    { key: 'kullanici', title: 'Kullanıcı' },
    { key: 'islem', title: 'İşlem' },
    { key: 'ip', title: 'IP Adresi' },
    { key: 'konum', title: 'Konum' },
    { key: 'cihaz', title: 'Cihaz' },
    { key: 'risk', title: 'Risk' },
    { key: 'sonuc', title: 'Sonuç' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(log => ({
    ...log,
    kullanici: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
          <User className="w-4 h-4 text-blue-400" />
        </div>
        <div>
          <div className="font-medium text-white">{log.kullanici}</div>
          <div className="text-xs text-gray-500">ID: {log.session}</div>
        </div>
      </div>
    ),
    islem: (
      <div className="flex items-center gap-2">
        <Activity className="w-4 h-4 text-purple-400" />
        <span className="text-white">{log.islem}</span>
      </div>
    ),
    ip: (
      <div className="flex items-center gap-2">
        <Globe className="w-4 h-4 text-green-400" />
        <code className="text-xs bg-gray-800 px-2 py-1 rounded text-green-300">{log.ip}</code>
      </div>
    ),
    konum: (
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center">
          <Globe className="w-3 h-3 text-amber-400" />
        </div>
        <span className="text-sm text-white">{log.konum}</span>
      </div>
    ),
    cihaz: (
      <div className="flex items-center gap-2">
        {log.cihaz.includes('Windows') && <Monitor className="w-4 h-4 text-blue-400" />}
        {log.cihaz.includes('iPhone') && <Smartphone className="w-4 h-4 text-gray-400" />}
        {log.cihaz.includes('Android') && <Smartphone className="w-4 h-4 text-green-400" />}
        {log.cihaz.includes('Mac') && <Monitor className="w-4 h-4 text-gray-300" />}
        {log.cihaz.includes('Server') && <Database className="w-4 h-4 text-purple-400" />}
        {log.cihaz.includes('Terminal') && <Terminal className="w-4 h-4 text-red-400" />}
        <span className="text-sm text-white">{log.cihaz}</span>
      </div>
    ),
    risk: (
      <Badge 
        variant={log.risk === 'Yüksek' ? 'error' : log.risk === 'Orta' ? 'warning' : 'success'}
        className={
          log.risk === 'Yüksek' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          log.risk === 'Orta' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-green-500/20 text-green-400 border-green-500/30'
        }
      >
        {log.risk === 'Yüksek' ? <AlertTriangle className="w-3 h-3 mr-1" /> :
         log.risk === 'Orta' ? <Shield className="w-3 h-3 mr-1" /> :
         <ShieldCheck className="w-3 h-3 mr-1" />}
        {log.risk}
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
        {log.sonuc === 'Başarılı' ? <Unlock className="w-3 h-3 mr-1" /> : <Lock className="w-3 h-3 mr-1" />}
        {log.sonuc}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedLog(log); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-red-400">
          <AlertTriangle className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      {/* Başlık */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Fingerprint className="w-6 h-6 text-cyan-400" />
            Kimlik Logları
          </h1>
          <p className="text-gray-400 mt-1">Güvenlik olayları ve kimlik doğrulama kayıtları</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Ham Log İndir
          </Button>
          <Button variant="primary" leftIcon={<FileText className="w-4 h-4" />}>
            Rapor Oluştur
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 border-cyan-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
              <Activity className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">{stats.toplamOlay}</div>
              <div className="text-sm text-gray-400">Toplam Olay</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Son 24 saat</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.basarili}</div>
              <div className="text-sm text-gray-400">Başarılı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İşlem başarılı</div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <ShieldOff className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.basarisiz}</div>
              <div className="text-sm text-gray-400">Başarısız</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İşlem başarısız</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.yuksekRisk}</div>
              <div className="text-sm text-gray-400">Yüksek Risk</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tehdit seviyesi</div>
        </Card>
      </div>

      {/* Risk Dağılımı ve Son Aktivite */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Risk Seviye Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Düşük Risk</span>
                <span className="text-green-400">{stats.dusukRisk} olay</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.dusukRisk / stats.toplamOlay) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Orta Risk</span>
                <span className="text-amber-400">{stats.ortaRisk} olay</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: `${(stats.ortaRisk / stats.toplamOlay) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Yüksek Risk</span>
                <span className="text-red-400">{stats.yuksekRisk} olay</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-500 to-rose-500 rounded-full" style={{ width: `${(stats.yuksekRisk / stats.toplamOlay) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Son Güvenlik Olayları" className="h-64">
          <div className="space-y-3 overflow-auto max-h-48">
            {kimlikLogData.filter(l => l.risk === 'Yüksek' || l.sonuc === 'Başarısız').slice(0, 5).map(log => (
              <div key={log.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    log.risk === 'Yüksek' ? 'bg-red-500/20' : 'bg-amber-500/20'
                  }`}>
                    {log.risk === 'Yüksek' ? <AlertTriangle className="w-4 h-4 text-red-400" /> : <Shield className="w-4 h-4 text-amber-400" />}
                  </div>
                  <div>
                    <div className="font-medium text-white text-sm">{log.islem}</div>
                    <div className="text-xs text-gray-500">{log.kullanici} • {log.ip}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={log.risk === 'Yüksek' ? 'error' : 'warning'} className="text-xs">
                    {log.risk}
                  </Badge>
                  <div className="text-xs text-gray-500">{log.tarih.split(' ')[1]}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Tablo ve Filtreler */}
      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Kullanıcı, IP veya işlem ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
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
            <Select
              label="Risk"
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Riskler' },
                ...riskSeviyeleri.map(r => ({ value: r, label: r }))
              ]}
              className="w-40"
            />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>
              Filtrele
            </Button>
          </div>
        </div>

        <Table columns={columns} data={tableData} />

        {/* Pagination */}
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

      {/* Detay Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Güvenlik Olay Detayı" size="md">
        {selectedLog && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedLog.islem}</h3>
                <p className="text-gray-400">{selectedLog.kullanici}</p>
              </div>
              <div className="flex gap-2">
                <Badge 
                  variant={selectedLog.risk === 'Yüksek' ? 'error' : selectedLog.risk === 'Orta' ? 'warning' : 'success'}
                  className="px-3 py-1"
                >
                  {selectedLog.risk}
                </Badge>
                <Badge 
                  variant={selectedLog.sonuc === 'Başarılı' ? 'success' : 'error'}
                  className="px-3 py-1"
                >
                  {selectedLog.sonuc}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tarih/Saat</div>
                <div className="font-medium text-white mt-1">{selectedLog.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">IP Adresi</div>
                <div className="font-medium text-white mt-1 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-green-400" />
                  {selectedLog.ip}
                </div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Konum</div>
                <div className="font-medium text-white mt-1">{selectedLog.konum}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Cihaz</div>
                <div className="font-medium text-white mt-1">{selectedLog.cihaz}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Session ID</div>
                <div className="font-medium text-white mt-1">{selectedLog.session}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">User Agent</div>
                <div className="font-medium text-white mt-1 text-xs">{selectedLog.userAgent}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">İşlem Detayı</div>
              <div className="text-white">{selectedLog.detay}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="primary" leftIcon={<AlertTriangle className="w-4 h-4" />}>Tehdit Analizi</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
