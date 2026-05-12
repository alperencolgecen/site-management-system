import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Inbox, Search as SearchIcon, Hourglass, CheckCircle2, User, Mail, Calendar, AlertCircle, Clock, FileText, Shield, Scale, Gavel, Globe } from 'lucide-react';

export default function VeriTalepleriPage() {
  const [search, setSearch] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [kanalFilter, setKanalFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTalep, setSelectedTalep] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi veri talep verileri
  const veriTalepData = [
    { id: 1, talepci: 'Ali Veli', email: 'ali.veli@site.com', tip: 'Erişim', kanal: 'E-posta', tarih: '2025-05-02', sonGun: '2025-05-17', durum: 'İnceleme', referans: 'DSR-1023', aciklama: 'Kişisel verilerime erişim talebi', oncelik: 'Normal', atanan: 'Veri Koruma Sorumlusu' },
    { id: 2, talepci: 'Fatma Yılmaz', email: 'fatma.yilmaz@site.com', tip: 'Silme', kanal: 'Portal', tarih: '2025-05-04', sonGun: '2025-05-19', durum: 'Bekliyor', referans: 'DSR-1024', aciklama: 'Hesabımın tamamen silinmesini talep ediyorum', oncelik: 'Yüksek', atanan: '-' },
    { id: 3, talepci: 'Hasan Demir', email: 'hasan.demir@site.com', tip: 'Düzeltme', kanal: 'E-posta', tarih: '2025-05-06', sonGun: '2025-05-21', durum: 'Tamamlandı', referans: 'DSR-1025', aciklama: 'Adres bilgilerimin güncellenmesi', oncelik: 'Normal', atanan: 'İK Departmanı' },
    { id: 4, talepci: 'Ayşe Kaya', email: 'ayse.kaya@site.com', tip: 'İtiraz', kanal: 'Noter', tarih: '2025-05-08', sonGun: '2025-05-23', durum: 'İnceleme', referans: 'DSR-1026', aciklama: 'Otomatik karar itirazı', oncelik: 'Acil', atanan: 'Hukuk Departmanı' },
    { id: 5, talepci: 'Mehmet Çelik', email: 'mehmet.celik@site.com', tip: 'Erişim', kanal: 'Portal', tarih: '2025-05-10', sonGun: '2025-05-25', durum: 'İşlemde', referans: 'DSR-1027', aciklama: 'Tüm işlem geçmişimi talep ediyorum', oncelik: 'Normal', atanan: 'IT Departmanı' },
    { id: 6, talepci: 'Zeynep Ak', email: 'zeynep.ak@site.com', tip: 'Taşıma', kanal: 'E-posta', tarih: '2025-05-12', sonGun: '2025-05-27', durum: 'Bekliyor', referans: 'DSR-1028', aciklama: 'Verilerimin başka hizmet sağlayıcıya taşınması', oncelik: 'Yüksek', atanan: '-' },
  ];

  // Filtreleme
  const filteredData = veriTalepData.filter(talep => {
    const matchesSearch = talep.talepci.toLowerCase().includes(search.toLowerCase()) ||
                         talep.email.toLowerCase().includes(search.toLowerCase()) ||
                         talep.referans.toLowerCase().includes(search.toLowerCase());
    const matchesTip = !tipFilter || talep.tip === tipFilter;
    const matchesDurum = !durumFilter || talep.durum === durumFilter;
    const matchesKanal = !kanalFilter || talep.kanal === kanalFilter;
    return matchesSearch && matchesTip && matchesDurum && matchesKanal;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamTalep: veriTalepData.length,
    incelemede: veriTalepData.filter(t => t.durum === 'İnceleme').length,
    bekleyen: veriTalepData.filter(t => t.durum === 'Bekliyor').length,
    tamamlanan: veriTalepData.filter(t => t.durum === 'Tamamlandı').length,
    islemde: veriTalepData.filter(t => t.durum === 'İşlemde').length,
    erisim: veriTalepData.filter(t => t.tip === 'Erişim').length,
    silme: veriTalepData.filter(t => t.tip === 'Silme').length,
    acil: veriTalepData.filter(t => t.oncelik === 'Acil').length,
  };

  const tipler = [...new Set(veriTalepData.map(t => t.tip))];
  const durumlar = [...new Set(veriTalepData.map(t => t.durum))];
  const kanallar = [...new Set(veriTalepData.map(t => t.kanal))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'referans', title: 'Referans' },
    { key: 'talepci', title: 'Başvuran' },
    { key: 'tip', title: 'Tür' },
    { key: 'kanal', title: 'Kanal' },
    { key: 'tarih', title: 'Tarih/Son Gün' },
    { key: 'oncelik', title: 'Öncelik' },
    { key: 'atanan', title: 'Atanan' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(talep => ({
    ...talep,
    referans: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center">
          <FileText className="w-4 h-4 text-teal-400" />
        </div>
        <code className="text-xs bg-gray-800 px-2 py-1 rounded text-teal-300">{talep.referans}</code>
      </div>
    ),
    talepci: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
          <User className="w-4 h-4 text-cyan-400" />
        </div>
        <div>
          <div className="font-medium text-white">{talep.talepci}</div>
          <div className="text-xs text-gray-500">{talep.email}</div>
        </div>
      </div>
    ),
    tip: (
      <div className="flex items-center gap-2">
        {talep.tip === 'Erişim' && <SearchIcon className="w-4 h-4 text-blue-400" />}
        {talep.tip === 'Silme' && <Trash2 className="w-4 h-4 text-red-400" />}
        {talep.tip === 'Düzeltme' && <Edit2 className="w-4 h-4 text-amber-400" />}
        {talep.tip === 'İtiraz' && <Gavel className="w-4 h-4 text-purple-400" />}
        {talep.tip === 'Taşıma' && <Shield className="w-4 h-4 text-green-400" />}
        <span className="text-white">{talep.tip}</span>
      </div>
    ),
    kanal: (
      <div className="flex items-center gap-2">
        {talep.kanal === 'E-posta' && <Mail className="w-4 h-4 text-amber-400" />}
        {talep.kanal === 'Portal' && <Globe className="w-4 h-4 text-blue-400" />}
        {talep.kanal === 'Noter' && <Scale className="w-4 h-4 text-purple-400" />}
        <span className="text-white">{talep.kanal}</span>
      </div>
    ),
    tarih: (
      <div className="text-sm">
        <div className="font-medium text-white">{talep.tarih}</div>
        <div className={`text-xs ${
          new Date(talep.sonGun) < new Date() ? 'text-red-400' : 'text-amber-400'
        }`}>{talep.sonGun}</div>
      </div>
    ),
    oncelik: (
      <Badge 
        variant={talep.oncelik === 'Acil' ? 'error' : talep.oncelik === 'Yüksek' ? 'warning' : 'info'}
        className={
          talep.oncelik === 'Acil' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          talep.oncelik === 'Yüksek' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
      >
        {talep.oncelik}
      </Badge>
    ),
    atanan: (
      <div className="text-sm">
        <div className="font-medium text-white">{talep.atanan || '-'}</div>
      </div>
    ),
    durum: (
      <Badge 
        variant={talep.durum === 'Tamamlandı' ? 'success' : talep.durum === 'İnceleme' ? 'warning' : talep.durum === 'İşlemde' ? 'info' : 'secondary'}
        className={
          talep.durum === 'Tamamlandı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          talep.durum === 'İnceleme' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          talep.durum === 'İşlemde' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
          'bg-gray-500/20 text-gray-400 border-gray-500/30'
        }
      >
        {talep.durum === 'Tamamlandı' ? <CheckCircle2 className="w-3 h-3 mr-1" /> :
         talep.durum === 'İnceleme' ? <SearchIcon className="w-3 h-3 mr-1" /> :
         talep.durum === 'İşlemde' ? <Clock className="w-3 h-3 mr-1" /> :
         <Hourglass className="w-3 h-3 mr-1" />}
        {talep.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedTalep(talep); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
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
            <Inbox className="w-6 h-6 text-teal-400" />
            Veri Talepleri
          </h1>
          <p className="text-gray-400 mt-1">KVKK kapsamında veri talepleri yönetimi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Talep
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-teal-600/20 to-cyan-600/20 border-teal-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center">
              <Inbox className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-teal-400">{stats.toplamTalep}</div>
              <div className="text-sm text-gray-400">Toplam Talep</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Aktif kuyruk</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <SearchIcon className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.incelemede}</div>
              <div className="text-sm text-gray-400">İnceleme</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İşlemde</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.bekleyen}</div>
              <div className="text-sm text-gray-400">Bekleyen</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Atama bekliyor</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.tamamlanan}</div>
              <div className="text-sm text-gray-400">Tamamlandı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Kapalı talepler</div>
        </Card>
      </div>

      {/* Talep Türü Dağılımı ve Son Aktivite */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Talep Türü Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><SearchIcon className="w-4 h-4" />Erişim</span>
                <span className="text-blue-400">{stats.erisim} talep</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.erisim / stats.toplamTalep) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Trash2 className="w-4 h-4" />Silme</span>
                <span className="text-red-400">{stats.silme} talep</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-500 to-rose-500 rounded-full" style={{ width: `${(stats.silme / stats.toplamTalep) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Edit2 className="w-4 h-4" />Düzeltme</span>
                <span className="text-amber-400">{veriTalepData.filter(t => t.tip === 'Düzeltme').length} talep</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: `${(veriTalepData.filter(t => t.tip === 'Düzeltme').length / stats.toplamTalep) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Son Talepler" className="h-64">
          <div className="space-y-3 overflow-auto max-h-48">
            {veriTalepData.slice(0, 5).map(talep => (
              <div key={talep.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    talep.durum === 'Tamamlandı' ? 'bg-green-500/20' : 
                    talep.durum === 'İnceleme' ? 'bg-amber-500/20' : 
                    talep.durum === 'İşlemde' ? 'bg-blue-500/20' : 'bg-gray-500/20'
                  }`}>
                    {talep.durum === 'Tamamlandı' ? <CheckCircle2 className="w-4 h-4 text-green-400" /> :
                     talep.durum === 'İnceleme' ? <SearchIcon className="w-4 h-4 text-amber-400" /> :
                     talep.durum === 'İşlemde' ? <Clock className="w-4 h-4 text-blue-400" /> :
                     <Hourglass className="w-4 h-4 text-gray-400" />}
                  </div>
                  <div>
                    <div className="font-medium text-white text-sm">{talep.talepci}</div>
                    <div className="text-xs text-gray-500">{talep.tip} • {talep.referans}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={talep.oncelik === 'Acil' ? 'error' : talep.oncelik === 'Yüksek' ? 'warning' : 'info'} className="text-xs">
                    {talep.oncelik}
                  </Badge>
                  <div className="text-xs text-gray-500">{talep.tarih}</div>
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
              placeholder="Başvuran, e-posta veya referans ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Tür"
              value={tipFilter}
              onChange={(e) => setTipFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Türler' },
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Veri Talep Detayı" size="md">
        {selectedTalep && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedTalep.referans}</h3>
                <p className="text-gray-400">{selectedTalep.talepci}</p>
              </div>
              <div className="flex gap-2">
                <Badge 
                  variant={selectedTalep.oncelik === 'Acil' ? 'error' : selectedTalep.oncelik === 'Yüksek' ? 'warning' : 'info'}
                  className="px-3 py-1"
                >
                  {selectedTalep.oncelik}
                </Badge>
                <Badge 
                  variant={selectedTalep.durum === 'Tamamlandı' ? 'success' : selectedTalep.durum === 'İnceleme' ? 'warning' : 'info'}
                  className="px-3 py-1"
                >
                  {selectedTalep.durum}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Talep Türü</div>
                <div className="font-medium text-white mt-1">{selectedTalep.tip}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kanal</div>
                <div className="font-medium text-white mt-1">{selectedTalep.kanal}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Talep Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedTalep.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Son Gün</div>
                <div className="font-medium text-white mt-1">{selectedTalep.sonGun}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">E-posta</div>
                <div className="font-medium text-white mt-1">{selectedTalep.email}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Atanan</div>
                <div className="font-medium text-white mt-1">{selectedTalep.atanan || '-'}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedTalep.aciklama}</div>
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
