import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, CheckCircle, Clock, AlertTriangle, Calendar, User, CheckSquare, MoreHorizontal } from 'lucide-react';

export default function GorevlerPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [oncelikFilter, setOncelikFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGorev, setSelectedGorev] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const gorevData = [
    { id: 1, baslik: 'Bahçe Sulama ve Bakım', aciklama: 'Tüm site bahçesinin sulama ve ot temizliği', atanan: 'Ahmet Yılmaz', kategori: 'Bakım', sonTarih: '15.01.2024', oncelik: 'Normal', durum: 'Bekliyor', olusturma: '10.01.2024', site: 'Güneş Sitesi' },
    { id: 2, baslik: 'Asansör Aylık Kontrol', aciklama: 'Asansörlerin periyodik bakım ve kontrolü', atanan: 'Mehmet Kaya', kategori: 'Teknik', sonTarih: '14.01.2024', oncelik: 'Yüksek', durum: 'Tamamlandı', olusturma: '08.01.2024', site: 'Deniz Sitesi' },
    { id: 3, baslik: 'Havuz Temizliği', aciklama: 'Havuz suyu değişimi ve filtre temizliği', atanan: 'Ali Demir', kategori: 'Bakım', sonTarih: '13.01.2024', oncelik: 'Normal', durum: 'Devam Ediyor', olusturma: '11.01.2024', site: 'Güneş Sitesi' },
    { id: 4, baslik: 'Acil: Elektrik Arızası', aciklama: 'A Blok elektrik panosunda arıza', atanan: 'Hasan Çelik', kategori: 'Teknik', sonTarih: '15.01.2024', oncelik: 'Acil', durum: 'Bekliyor', olusturma: '15.01.2024', site: 'Orman Sitesi' },
    { id: 5, baslik: 'Otopark Temizliği', aciklama: 'Aylık otopark yıkama ve temizlik', atanan: 'Ayşe Şahin', kategori: 'Temizlik', sonTarih: '16.01.2024', oncelik: 'Düşük', durum: 'Bekliyor', olusturma: '12.01.2024', site: 'Yıldız Residence' },
    { id: 6, baslik: 'Güvenlik Kamerası Kurulum', aciklama: 'Yeni kamera sisteminin kurulumu', atanan: 'Can Öztürk', kategori: 'Güvenlik', sonTarih: '10.01.2024', oncelik: 'Yüksek', durum: 'Tamamlandı', olusturma: '05.01.2024', site: 'Ege Park' },
  ];

  const filteredData = gorevData.filter(g => {
    const matchesSearch = g.baslik.toLowerCase().includes(search.toLowerCase()) || g.aciklama.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || g.durum === durumFilter;
    const matchesOncelik = !oncelikFilter || g.oncelik === oncelikFilter;
    return matchesSearch && matchesDurum && matchesOncelik;
  });

  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplam: gorevData.length,
    bekleyen: gorevData.filter(g => g.durum === 'Bekliyor').length,
    devam: gorevData.filter(g => g.durum === 'Devam Ediyor').length,
    tamamlandi: gorevData.filter(g => g.durum === 'Tamamlandı').length,
    acil: gorevData.filter(g => g.oncelik === 'Acil').length,
  };

  const getOncelikColor = (o: string) => {
    switch (o) {
      case 'Acil': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Yüksek': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Normal': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getDurumIcon = (d: string) => {
    switch (d) {
      case 'Tamamlandı': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'Devam Ediyor': return <Clock className="w-4 h-4 text-blue-400" />;
      default: return <MoreHorizontal className="w-4 h-4 text-amber-400" />;
    }
  };

  const columns = [
    { key: 'gorev', title: 'Görev' },
    { key: 'atanan', title: 'Atanan' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'oncelik', title: 'Öncelik' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(g => ({
    gorev: (
      <div>
        <div className="font-medium text-white">{g.baslik}</div>
        <div className="text-sm text-gray-500">{g.kategori} • {g.site}</div>
      </div>
    ),
    atanan: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-medium">{g.atanan[0]}</div>
        <span className="text-gray-300">{g.atanan}</span>
      </div>
    ),
    tarih: (
      <div className="text-sm">
        <div className="text-gray-400">Son: {g.sonTarih}</div>
        <div className="text-gray-500 text-xs">Oluşturma: {g.olusturma}</div>
      </div>
    ),
    oncelik: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getOncelikColor(g.oncelik)}`}>
        {g.oncelik === 'Acil' && <AlertTriangle className="w-3 h-3 mr-1" />}
        {g.oncelik}
      </span>
    ),
    durum: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        g.durum === 'Tamamlandı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
        g.durum === 'Devam Ediyor' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
        'bg-amber-500/20 text-amber-400 border-amber-500/30'
      }`}>
        {getDurumIcon(g.durum)}
        <span className="ml-1">{g.durum}</span>
      </span>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedGorev(g); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        {g.durum !== 'Tamamlandı' && (
          <Button variant="ghost" size="sm" className="text-green-400">
            <CheckSquare className="w-4 h-4" />
          </Button>
        )}
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Görev Yönetimi</h1>
          <p className="text-gray-400 mt-1">Personel görevlerini takip edin</p>
        </div>
        <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Yeni Görev</Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Görev</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.bekleyen}</div>
          <div className="text-sm text-gray-400">Bekliyor</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-blue-400">{stats.devam}</div>
          <div className="text-sm text-gray-400">Devam Ediyor</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.tamamlandi}</div>
          <div className="text-sm text-gray-400">Tamamlandı</div>
        </Card>
        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="text-2xl font-bold text-red-400">{stats.acil}</div>
          <div className="text-sm text-gray-400">Acil Görev</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Görev ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, { value: 'Bekliyor', label: 'Bekliyor' }, { value: 'Devam Ediyor', label: 'Devam Ediyor' }, { value: 'Tamamlandı', label: 'Tamamlandı' }]} className="w-40" />
            <Select value={oncelikFilter} onChange={(e) => setOncelikFilter(e.target.value)} options={[{ value: '', label: 'Tüm Öncelikler' }, { value: 'Acil', label: 'Acil' }, { value: 'Yüksek', label: 'Yüksek' }, { value: 'Normal', label: 'Normal' }, { value: 'Düşük', label: 'Düşük' }]} className="w-40" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-800">
          <div className="text-sm text-gray-500">Toplam {filteredData.length} kayıttan {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredData.length)} arası gösteriliyor</div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Önceki</Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => <Button key={page} variant={currentPage === page ? 'primary' : 'secondary'} size="sm" onClick={() => setCurrentPage(page)}>{page}</Button>)}
            <Button variant="secondary" size="sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Sonraki</Button>
          </div>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Görev Detayı" size="md">
        {selectedGorev && (
          <div className="space-y-4">
            <div className="pb-4 border-b border-gray-700">
              <h3 className="text-xl font-semibold text-white">{selectedGorev.baslik}</h3>
              <p className="text-gray-400 mt-1">{selectedGorev.site}</p>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <p className="text-gray-300">{selectedGorev.aciklama}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Atanan</div><div className="font-medium text-white">{selectedGorev.atanan}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kategori</div><div className="font-medium text-white">{selectedGorev.kategori}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Son Tarih</div><div className="font-medium text-white">{selectedGorev.sonTarih}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Durum</div><div className="font-medium text-white">{selectedGorev.durum}</div></div>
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
