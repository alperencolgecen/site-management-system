import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, AlertTriangle, AlertCircle, CheckCircle, Clock, Calendar, MapPin, User, TrendingUp, Wrench, Zap, Shield, FileText } from 'lucide-react';

export default function EksikliklerPage() {
  const [search, setSearch] = useState('');
  const [oncelikFilter, setOncelikFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEksiklik, setSelectedEksiklik] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const eksiklikData = [
    { id: 1, konu: 'B blok sıva çatlakları', birim: 'B Blok cephe', oncelik: 'Yüksek', termin: '2025-06-01', sorumlu: 'Teknik', durum: 'Devam ediyor', aciklama: 'Dış cephe sıvalarında yapısal çatlaklar mevcut', maliyet: 25000, raporTarihi: '2025-05-10', atanan: 'Ahmet Yılmaz' },
    { id: 2, konu: 'Havuz filtresi kaçağı', birim: 'Havuz mekanik', oncelik: 'Kritik', termin: '2025-05-15', sorumlu: 'Havuz Ltd.', durum: 'Planlandı', aciklama: 'Filtre sisteminde su kaçağı tespit edildi', maliyet: 8500, raporTarihi: '2025-05-11', atanan: 'Mehmet Kaya' },
    { id: 3, konu: 'Otopark LED arızası', birim: 'P2 kat', oncelik: 'Orta', termin: '2025-05-30', sorumlu: 'Elektrik', durum: 'Çözüldü', aciklama: 'Otopark aydınlatma LED armatürleri arızalı', maliyet: 3200, raporTarihi: '2025-05-08', atanan: 'Ali Demir' },
    { id: 4, konu: 'Asansör kapı sensörü', birim: 'A Blok asansör', oncelik: 'Kritik', termin: '2025-05-14', sorumlu: 'Asansör A.Ş.', durum: 'Devam ediyor', aciklama: 'Asansör kapı kapanmıyor, sensör arızası', maliyet: 15000, raporTarihi: '2025-05-12', atanan: 'Veli Çelik' },
    { id: 5, konu: 'Yangın alarmı test', birim: 'Tüm katlar', oncelik: 'Yüksek', termin: '2025-05-20', sorumlu: 'Güvenlik', durum: 'Planlandı', aciklama: 'Yangın alarm sistemi periyodik bakım gerekli', maliyet: 12000, raporTarihi: '2025-05-09', atanan: 'Hasan Ak' },
    { id: 6, konu: 'Çatı su yalıtımı', birim: 'Çatı katı', oncelik: 'Orta', termin: '2025-06-15', sorumlu: 'İnşaat', durum: 'Devam ediyor', aciklama: 'Çatı su yalıtımında deformasyon var', maliyet: 45000, raporTarihi: '2025-05-07', atanan: 'Ayşe Yılmaz' },
    { id: 7, konu: 'Jeneratör yağ değişimi', birim: 'Jeneratör dairesi', oncelik: 'Yüksek', termin: '2025-05-25', sorumlu: 'Jeneratör Pro', durum: 'Planlandı', aciklama: 'Jeneratör periyodik yağ değişimi zamanı geldi', maliyet: 6500, raporTarihi: '2025-05-06', atanan: 'Fatma Kaya' },
    { id: 8, konu: 'Kamera sistemi güncelleme', birim: 'Güvenlik merkezi', oncelik: 'Orta', termin: '2025-06-01', sorumlu: 'SecureCam', durum: 'Çözüldü', aciklama: 'Kamera yazılımı güncellemesi gerekli', maliyet: 8500, raporTarihi: '2025-05-05', atanan: 'Zeynep Ak' },
  ];

  const filteredData = eksiklikData.filter(eksiklik => {
    const matchesSearch = eksiklik.konu.toLowerCase().includes(search.toLowerCase()) ||
                         eksiklik.birim.toLowerCase().includes(search.toLowerCase());
    const matchesOncelik = !oncelikFilter || eksiklik.oncelik === oncelikFilter;
    const matchesDurum = !durumFilter || eksiklik.durum === durumFilter;
    return matchesSearch && matchesOncelik && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplam: eksiklikData.length,
    devamEden: eksiklikData.filter(e => e.durum === 'Devam ediyor').length,
    planlandi: eksiklikData.filter(e => e.durum === 'Planlandı').length,
    cozuldu: eksiklikData.filter(e => e.durum === 'Çözüldü').length,
    kritik: eksiklikData.filter(e => e.oncelik === 'Kritik').length,
    yuksek: eksiklikData.filter(e => e.oncelik === 'Yüksek').length,
    toplamMaliyet: eksiklikData.reduce((acc, e) => acc + e.maliyet, 0),
    geciken: eksiklikData.filter(e => {
      const termin = new Date(e.termin);
      const bugun = new Date();
      return termin < bugun && e.durum !== 'Çözüldü';
    }).length,
  };

  const oncelikler = [...new Set(eksiklikData.map(e => e.oncelik))];
  const durumlar = [...new Set(eksiklikData.map(e => e.durum))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'konu', title: 'Konu' },
    { key: 'birim', title: 'Lokasyon' },
    { key: 'oncelik', title: 'Öncelik' },
    { key: 'termin', title: 'Termin' },
    { key: 'sorumlu', title: 'Sorumlu' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(eksiklik => ({
    ...eksiklik,
    konu: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{eksiklik.konu}</div>
        <div className="text-xs text-gray-500 mt-1">{eksiklik.aciklama}</div>
      </div>
    ),
    birim: (
      <div className="flex items-center gap-2">
        <MapPin className="w-4 h-4 text-gray-400" />
        <span className="text-white">{eksiklik.birim}</span>
      </div>
    ),
    oncelik: (
      <Badge 
        variant={
          eksiklik.oncelik === 'Kritik' ? 'error' :
          eksiklik.oncelik === 'Yüksek' ? 'warning' :
          'default'
        }
        className={
          eksiklik.oncelik === 'Kritik' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          eksiklik.oncelik === 'Yüksek' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
      >
        {eksiklik.oncelik === 'Kritik' ? <Zap className="w-3 h-3 mr-1" /> :
         eksiklik.oncelik === 'Yüksek' ? <AlertTriangle className="w-3 h-3 mr-1" /> :
         <Clock className="w-3 h-3 mr-1" />}
        {eksiklik.oncelik}
      </Badge>
    ),
    termin: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <span className={`text-sm ${
          new Date(eksiklik.termin) < new Date() && eksiklik.durum !== 'Çözüldü' ? 'text-red-400' : 'text-white'
        }`}>
          {eksiklik.termin}
        </span>
      </div>
    ),
    sorumlu: (
      <div className="flex items-center gap-2">
        <User className="w-4 h-4 text-gray-400" />
        <div>
          <div className="text-white">{eksiklik.sorumlu}</div>
          <div className="text-xs text-gray-500">{eksiklik.atanan}</div>
        </div>
      </div>
    ),
    durum: (
      <Badge 
        variant={
          eksiklik.durum === 'Devam ediyor' ? 'warning' :
          eksiklik.durum === 'Planlandı' ? 'default' :
          'success'
        }
        className={
          eksiklik.durum === 'Devam ediyor' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          eksiklik.durum === 'Planlandı' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
          'bg-green-500/20 text-green-400 border-green-500/30'
        }
      >
        {eksiklik.durum === 'Devam ediyor' ? <Clock className="w-3 h-3 mr-1" /> :
         eksiklik.durum === 'Planlandı' ? <Calendar className="w-3 h-3 mr-1" /> :
         <CheckCircle className="w-3 h-3 mr-1" />}
        {eksiklik.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedEksiklik(eksiklik); setIsModalOpen(true); }}>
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
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-red-400" />
            Eksiklikler
          </h1>
          <p className="text-gray-400 mt-1">Tespit edilen eksikliklerin takibi ve yönetimi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Eksiklik
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-red-600/20 to-orange-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.toplam}</div>
              <div className="text-sm text-gray-400">Toplam Eksiklik</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm kayıtlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.devamEden}</div>
              <div className="text-sm text-gray-400">Devam Eden</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İşlem süren</div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.kritik}</div>
              <div className="text-sm text-gray-400">Kritik Öncelik</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Acil müdahale gerekli</div>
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
          <div className="text-xs text-gray-500">Tamamlanan</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Durum Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Clock className="w-4 h-4" />Devam Eden</span>
                <span className="text-amber-400">{stats.devamEden} eksiklik</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" style={{ width: `${(stats.devamEden / stats.toplam) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Calendar className="w-4 h-4" />Planlandı</span>
                <span className="text-blue-400">{stats.planlandi} eksiklik</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.planlandi / stats.toplam) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><CheckCircle className="w-4 h-4" />Çözüldü</span>
                <span className="text-green-400">{stats.cozuldu} eksiklik</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.cozuldu / stats.toplam) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Öncelik ve Maliyet Analizi" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Toplam Maliyet</div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamMaliyet.toLocaleString('tr-TR')} ₺</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Kritik Öncelik</div>
              <div className="text-xl font-bold text-red-400">{stats.kritik} eksiklik</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Yüksek Öncelik</div>
              <div className="text-xl font-bold text-amber-400">{stats.yuksek} eksiklik</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Geciken</div>
              <div className="text-xl font-bold text-red-400">{stats.geciken} eksiklik</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Konu veya birim ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Öncelik"
              value={oncelikFilter}
              onChange={(e) => setOncelikFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Öncelikler' },
                ...oncelikler.map(o => ({ value: o, label: o }))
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Eksiklik Detayı" size="md">
        {selectedEksiklik && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedEksiklik.konu}</h3>
                <p className="text-gray-400">{selectedEksiklik.birim}</p>
              </div>
              <Badge 
                variant={
                  selectedEksiklik.oncelik === 'Kritik' ? 'error' :
                  selectedEksiklik.oncelik === 'Yüksek' ? 'warning' :
                  'default'
                }
                className="px-3 py-1"
              >
                {selectedEksiklik.oncelik}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Termin Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedEksiklik.termin}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Durum</div>
                <div className="font-medium text-white mt-1">{selectedEksiklik.durum}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Sorumlu Birim</div>
                <div className="font-medium text-white mt-1">{selectedEksiklik.sorumlu}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Atanan Kişi</div>
                <div className="font-medium text-white mt-1">{selectedEksiklik.atanan}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Maliyet</div>
                <div className="font-medium text-white mt-1">{selectedEksiklik.maliyet.toLocaleString('tr-TR')} ₺</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Rapor Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedEksiklik.raporTarihi}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedEksiklik.aciklama}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="primary" leftIcon={<Wrench className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
