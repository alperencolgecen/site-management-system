import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Bell, Zap, ZapOff, Timer, CheckCircle, XCircle, Clock, AlertCircle, Smartphone, Mail, Webhook, Calendar, User, TrendingUp, Activity, Server, Cpu, Wifi } from 'lucide-react';

export default function BildirimLoglariPage() {
  const [search, setSearch] = useState('');
  const [kanalFilter, setKanalFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [olayFilter, setOlayFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBildirim, setSelectedBildirim] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi bildirim log verileri
  const bildirimData = [
    { id: 1, kanal: 'Push', olay: 'Ödeme alındı', alici: 'user-104', tetik: 'Ödeme servisi', tarih: '2025-05-12 09:01', durum: 'İletildi', latencyMs: 120, aciklama: 'Mayıs ayı aidat ödemesi başarılı', hataMesaji: '', sistemKaynak: 'payment-gateway' },
    { id: 2, kanal: 'E-posta', olay: 'Aidat hatırlatma', alici: 'batch-458', tetik: 'Zamanlayıcı', tarih: '2025-05-12 08:30', durum: 'İletildi', latencyMs: 890, aciklama: 'Mayıs ayı aidat hatırlatma e-postası', hataMesaji: '', sistemKaynak: 'scheduler' },
    { id: 3, kanal: 'SMS', olay: 'OTP kodu', alici: '+90532***', tetik: 'Kimlik servisi', tarih: '2025-05-11 22:14', durum: 'Başarısız', latencyMs: 0, aciklama: '2FA OTP kodu gönderimi', hataMesaji: 'SMS gateway timeout', sistemKaynak: 'auth-service' },
    { id: 4, kanal: 'Webhook', olay: 'IoT alarm', alici: 'integrasyon-x', tetik: 'IoT gateway', tarih: '2025-05-11 19:44', durum: 'İletildi', latencyMs: 340, aciklama: 'Asansör arıza alarmı', hataMesaji: '', sistemKaynak: 'iot-gateway' },
    { id: 5, kanal: 'Push', olay: 'Duyuru', alici: 'all-users', tetik: 'Yönetim paneli', tarih: '2025-05-11 15:20', durum: 'İletildi', latencyMs: 250, aciklama: 'Genel site duyurusu', hataMesaji: '', sistemKaynak: 'admin-panel' },
    { id: 6, kanal: 'E-posta', olay: 'Şifre sıfırlama', alici: 'user-231', tetik: 'Kullanıcı', tarih: '2025-05-11 11:45', durum: 'İletildi', latencyMs: 450, aciklama: 'Kullanıcı şifre sıfırlama isteği', hataMesaji: '', sistemKaynak: 'auth-service' },
    { id: 7, kanal: 'SMS', olay: 'Acil durum', alici: '+90555***', tetik: 'Güvenlik sistemi', tarih: '2025-05-10 23:30', durum: 'İletildi', latencyMs: 180, aciklama: 'Geçersiz kart erişimi', hataMesaji: '', sistemKaynak: 'security-system' },
    { id: 8, kanal: 'Webhook', olay: 'Ödeme webhook', alici: 'payment-api', tetik: 'Banka', tarih: '2025-05-10 18:15', durum: 'Başarısız', latencyMs: 0, aciklama: 'Ödeme webhook callback', hataMesaji: 'Connection refused', sistemKaynak: 'bank-integration' },
  ];

  // Filtreleme
  const filteredData = bildirimData.filter(bildirim => {
    const matchesSearch = bildirim.olay.toLowerCase().includes(search.toLowerCase()) ||
                         bildirim.alici.toLowerCase().includes(search.toLowerCase()) ||
                         bildirim.tetik.toLowerCase().includes(search.toLowerCase());
    const matchesKanal = !kanalFilter || bildirim.kanal === kanalFilter;
    const matchesDurum = !durumFilter || bildirim.durum === durumFilter;
    const matchesOlay = !olayFilter || bildirim.olay === olayFilter;
    return matchesSearch && matchesKanal && matchesDurum && matchesOlay;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamBildirim: bildirimData.length,
    iletildi: bildirimData.filter(b => b.durum === 'İletildi').length,
    basarisiz: bildirimData.filter(b => b.durum === 'Başarısız').length,
    ortalamaGecikme: Math.round(bildirimData.reduce((acc, b) => acc + b.latencyMs, 0) / bildirimData.length),
    push: bildirimData.filter(b => b.kanal === 'Push').length,
    eposta: bildirimData.filter(b => b.kanal === 'E-posta').length,
    sms: bildirimData.filter(b => b.kanal === 'SMS').length,
    webhook: bildirimData.filter(b => b.kanal === 'Webhook').length,
    basariOrani: Math.round((bildirimData.filter(b => b.durum === 'İletildi').length / bildirimData.length) * 100),
  };

  const kanallar = [...new Set(bildirimData.map(b => b.kanal))];
  const durumlar = [...new Set(bildirimData.map(b => b.durum))];
  const olaylar = [...new Set(bildirimData.map(b => b.olay))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'tarih', title: 'Zaman' },
    { key: 'kanal', title: 'Kanal' },
    { key: 'olay', title: 'Olay' },
    { key: 'alici', title: 'Alıcı' },
    { key: 'tetik', title: 'Kaynak' },
    { key: 'latencyMs', title: 'Gecikme' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(bildirim => ({
    ...bildirim,
    tarih: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <span className="text-white">{bildirim.tarih}</span>
      </div>
    ),
    kanal: (
      <div className="flex items-center gap-2">
        {bildirim.kanal === 'Push' && <Smartphone className="w-4 h-4 text-blue-400" />}
        {bildirim.kanal === 'E-posta' && <Mail className="w-4 h-4 text-green-400" />}
        {bildirim.kanal === 'SMS' && <Smartphone className="w-4 h-4 text-purple-400" />}
        {bildirim.kanal === 'Webhook' && <Webhook className="w-4 h-4 text-orange-400" />}
        <span className="text-white">{bildirim.kanal}</span>
      </div>
    ),
    olay: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{bildirim.olay}</div>
        <div className="text-xs text-gray-500 mt-1">{bildirim.aciklama}</div>
      </div>
    ),
    alici: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
          <User className="w-4 h-4 text-indigo-400" />
        </div>
        <span className="text-white">{bildirim.alici}</span>
      </div>
    ),
    tetik: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-slate-500/20 flex items-center justify-center">
          <Server className="w-4 h-4 text-slate-400" />
        </div>
        <span className="text-white">{bildirim.tetik}</span>
      </div>
    ),
    latencyMs: (
      <div className="flex items-center gap-2">
        <Timer className="w-4 h-4 text-amber-400" />
        <span className={`font-mono text-sm ${
          bildirim.latencyMs === 0 ? 'text-red-400' :
          bildirim.latencyMs < 200 ? 'text-green-400' :
          bildirim.latencyMs < 500 ? 'text-amber-400' :
          'text-red-400'
        }`}>
          {bildirim.latencyMs}ms
        </span>
      </div>
    ),
    durum: (
      <Badge 
        variant={
          bildirim.durum === 'İletildi' ? 'success' :
          'error'
        }
        className={
          bildirim.durum === 'İletildi' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          'bg-red-500/20 text-red-400 border-red-500/30'
        }
      >
        {bildirim.durum === 'İletildi' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         <XCircle className="w-3 h-3 mr-1" />}
        {bildirim.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedBildirim(bildirim); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <Activity className="w-4 h-4" />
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
            <Bell className="w-6 h-6 text-amber-400" />
            Bildirim Logları
          </h1>
          <p className="text-gray-400 mt-1">Bildirim teslimat takibi ve performans analizi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Test Bildirimi
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Bell className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.toplamBildirim}</div>
              <div className="text-sm text-gray-400">Toplam Bildirim</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm loglar</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.basariOrani}%</div>
              <div className="text-sm text-gray-400">Başarı Oranı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Teslimat başarısı</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Timer className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.ortalamaGecikme}ms</div>
              <div className="text-sm text-gray-400">Ort. Gecikme</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Performans metrik</div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.basarisiz}</div>
              <div className="text-sm text-gray-400">Başarısız</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İletilemeyenler</div>
        </Card>
      </div>

      {/* Kanal Dağılımı ve Performans Metrikleri */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Kanal Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Smartphone className="w-4 h-4" />Push</span>
                <span className="text-blue-400">{stats.push} bildirim</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.push / stats.toplamBildirim) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Mail className="w-4 h-4" />E-posta</span>
                <span className="text-green-400">{stats.eposta} bildirim</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.eposta / stats.toplamBildirim) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Smartphone className="w-4 h-4" />SMS</span>
                <span className="text-purple-400">{stats.sms} bildirim</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full" style={{ width: `${(stats.sms / stats.toplamBildirim) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Webhook className="w-4 h-4" />Webhook</span>
                <span className="text-orange-400">{stats.webhook} bildirim</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full" style={{ width: `${(stats.webhook / stats.toplamBildirim) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Sistem Kaynakları" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {[...new Set(bildirimData.map(b => b.sistemKaynak))].map(kaynak => {
              const kaynakBildirimleri = bildirimData.filter(b => b.sistemKaynak === kaynak);
              const kaynakBasarili = kaynakBildirimleri.filter(b => b.durum === 'İletildi').length;
              const kaynakGecikme = kaynakBildirimleri.reduce((acc, b) => acc + b.latencyMs, 0) / kaynakBildirimleri.length;
              return (
                <div key={kaynak} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-500/20 flex items-center justify-center">
                      <Cpu className="w-4 h-4 text-slate-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm">{kaynak}</div>
                      <div className="text-xs text-gray-500">{kaynakBildirimleri.length} bildirim • {Math.round(kaynakGecikme)}ms avg</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">{kaynakBasarili}/{kaynakBildirimleri.length}</div>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-slate-500 to-gray-500 rounded-full" 
                        style={{ width: `${(kaynakBasarili / kaynakBildirimleri.length) * 100}%` }} 
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Tablo ve Filtreler */}
      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Olay, alıcı veya kaynak ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Kanal"
              value={kanalFilter}
              onChange={(e) => setKanalFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Kanallar' },
                ...kanallar.map(k => ({ value: k, label: k }))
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
            <Select
              label="Olay"
              value={olayFilter}
              onChange={(e) => setOlayFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Olaylar' },
                ...olaylar.map(o => ({ value: o, label: o }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Bildirim Detayı" size="md">
        {selectedBildirim && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedBildirim.olay}</h3>
                <p className="text-gray-400">{selectedBildirim.kanal} • {selectedBildirim.tarih}</p>
              </div>
              <Badge 
                variant={
                  selectedBildirim.durum === 'İletildi' ? 'success' :
                  'error'
                }
                className="px-3 py-1"
              >
                {selectedBildirim.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kanal</div>
                <div className="font-medium text-white mt-1">{selectedBildirim.kanal}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Alıcı</div>
                <div className="font-medium text-white mt-1">{selectedBildirim.alici}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tetikleyen</div>
                <div className="font-medium text-white mt-1">{selectedBildirim.tetik}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Gecikme</div>
                <div className="font-medium text-white mt-1">{selectedBildirim.latencyMs}ms</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Sistem Kaynak</div>
                <div className="font-medium text-white mt-1">{selectedBildirim.sistemKaynak}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tarih</div>
                <div className="font-medium text-white mt-1">{selectedBildirim.tarih}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedBildirim.aciklama}</div>
            </div>

            {selectedBildirim.hataMesaji && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                <div className="text-sm text-red-400 mb-2">Hata Mesajı</div>
                <div className="text-red-300">{selectedBildirim.hataMesaji}</div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<Activity className="w-4 h-4" />}>Detaylar</Button>
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Yeniden Dene</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
