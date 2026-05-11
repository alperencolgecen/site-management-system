import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, FileText, CheckCircle, XCircle, Clock, DollarSign, Calendar, User, FileCheck } from 'lucide-react';

export default function FaturalarPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFatura, setSelectedFatura] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi fatura verileri
  const faturaData = [
    { id: 1, faturaNo: 'FAT-2024-001', sakin: 'Ali Veli', birim: 'A-101', tip: 'Elektrik', tutar: 450, donem: 'Ocak 2024', kesimTarihi: '01.01.2024', sonOdeme: '15.01.2024', odemeTarihi: '10.01.2024', durum: 'Ödendi', faturaNoDis: 'ELK-4521' },
    { id: 2, faturaNo: 'FAT-2024-002', sakin: 'Fatma Yılmaz', birim: 'B-202', tip: 'Su', tutar: 125, donem: 'Ocak 2024', kesimTarihi: '01.01.2024', sonOdeme: '15.01.2024', odemeTarihi: '05.01.2024', durum: 'Ödendi', faturaNoDis: 'SU-7894' },
    { id: 3, faturaNo: 'FAT-2024-003', sakin: 'Mehmet Demir', birim: 'C-305', tip: 'Doğalgaz', tutar: 680, donem: 'Ocak 2024', kesimTarihi: '01.01.2024', sonOdeme: '15.01.2024', odemeTarihi: null, durum: 'Bekliyor', faturaNoDis: 'DGZ-1236' },
    { id: 4, faturaNo: 'FAT-2024-004', sakin: 'Ayşe Kaya', birim: 'A-102', tip: 'Elektrik', tutar: 320, donem: 'Ocak 2024', kesimTarihi: '01.01.2024', sonOdeme: '15.01.2024', odemeTarihi: '14.01.2024', durum: 'Ödendi', faturaNoDis: 'ELK-4522' },
    { id: 5, faturaNo: 'FAT-2024-005', sakin: 'Hasan Öztürk', birim: 'D-501', tip: 'Su', tutar: 210, donem: 'Ocak 2024', kesimTarihi: '01.01.2024', sonOdeme: '15.01.2024', odemeTarihi: null, durum: 'Gecikmiş', faturaNoDis: 'SU-7895' },
    { id: 6, faturaNo: 'FAT-2023-089', sakin: 'Ali Veli', birim: 'A-101', tip: 'Elektrik', tutar: 380, donem: 'Aralık 2023', kesimTarihi: '01.12.2023', sonOdeme: '15.12.2023', odemeTarihi: '08.12.2023', durum: 'Ödendi', faturaNoDis: 'ELK-4231' },
  ];

  const filteredData = faturaData.filter(f => {
    const matchesSearch = f.sakin.toLowerCase().includes(search.toLowerCase()) ||
                         f.faturaNo.toLowerCase().includes(search.toLowerCase()) ||
                         f.birim.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || f.durum === durumFilter;
    const matchesTip = !tipFilter || f.tip === tipFilter;
    return matchesSearch && matchesDurum && matchesTip;
  });

  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplam: faturaData.length,
    odenen: faturaData.filter(f => f.durum === 'Ödendi').length,
    bekleyen: faturaData.filter(f => f.durum === 'Bekliyor').length,
    gecikmis: faturaData.filter(f => f.durum === 'Gecikmiş').length,
    toplamTutar: faturaData.reduce((acc, f) => acc + f.tutar, 0),
    tahsilat: faturaData.filter(f => f.durum === 'Ödendi').reduce((acc, f) => acc + f.tutar, 0),
    bekleyenTutar: faturaData.filter(f => f.durum !== 'Ödendi').reduce((acc, f) => acc + f.tutar, 0),
  };

  const faturalar = [...new Set(faturaData.map(f => f.tip))];

  const getTipIcon = (tip: string) => {
    switch (tip) {
      case 'Elektrik': return <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center"><span className="text-amber-400 text-lg">⚡</span></div>;
      case 'Su': return <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center"><span className="text-blue-400 text-lg">💧</span></div>;
      case 'Doğalgaz': return <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center"><span className="text-red-400 text-lg">🔥</span></div>;
      default: return <div className="w-8 h-8 rounded-lg bg-gray-500/20 flex items-center justify-center"><FileText className="w-4 h-4 text-gray-400" /></div>;
    }
  };

  const columns = [
    { key: 'fatura', title: 'Fatura' },
    { key: 'sakinBirim', title: 'Sakin / Birim' },
    { key: 'donem', title: 'Dönem' },
    { key: 'tutar', title: 'Tutar' },
    { key: 'sonOdeme', title: 'Son Ödeme' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(f => ({
    fatura: (
      <div className="flex items-center gap-3">
        {getTipIcon(f.tip)}
        <div>
          <div className="font-medium text-white">{f.faturaNo}</div>
          <div className="text-sm text-gray-500">{f.tip} • {f.faturaNoDis}</div>
        </div>
      </div>
    ),
    sakinBirim: (
      <div>
        <div className="text-white">{f.sakin}</div>
        <div className="text-sm text-gray-500">{f.birim}</div>
      </div>
    ),
    donem: <span className="text-gray-400">{f.donem}</span>,
    tutar: <span className="font-semibold text-white">{f.tutar.toLocaleString('tr-TR')} ₺</span>,
    sonOdeme: (
      <div className="text-sm">
        <div className={f.durum === 'Gecikmiş' ? 'text-red-400' : 'text-gray-400'}>{f.sonOdeme}</div>
        {f.odemeTarihi && <div className="text-green-400 text-xs">Ödendi: {f.odemeTarihi}</div>}
      </div>
    ),
    durum: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        f.durum === 'Ödendi' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
        f.durum === 'Gecikmiş' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
        'bg-amber-500/20 text-amber-400 border-amber-500/30'
      }`}>
        {f.durum === 'Ödendi' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         f.durum === 'Gecikmiş' ? <XCircle className="w-3 h-3 mr-1" /> :
         <Clock className="w-3 h-3 mr-1" />}
        {f.durum}
      </span>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedFatura(f); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        {f.durum !== 'Ödendi' && (
          <Button variant="ghost" size="sm" className="text-green-400">
            <FileCheck className="w-4 h-4" />
          </Button>
        )}
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Fatura Yönetimi</h1>
          <p className="text-gray-400 mt-1">Site faturalarını takip edin ve yönetin</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>Dışa Aktar</Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Yeni Fatura</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Fatura</div>
          <div className="text-lg font-semibold text-white mt-1">{stats.toplamTutar.toLocaleString('tr-TR')} ₺</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.odenen}</div>
          <div className="text-sm text-gray-400">Ödenen</div>
          <div className="text-lg font-semibold text-white mt-1">{stats.tahsilat.toLocaleString('tr-TR')} ₺</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.bekleyen}</div>
          <div className="text-sm text-gray-400">Bekleyen</div>
          <div className="text-lg font-semibold text-white mt-1">{faturaData.filter(f => f.durum === 'Bekliyor').reduce((acc, f) => acc + f.tutar, 0).toLocaleString('tr-TR')} ₺</div>
        </Card>
        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="text-2xl font-bold text-red-400">{stats.gecikmis}</div>
          <div className="text-sm text-gray-400">Gecikmiş</div>
          <div className="text-lg font-semibold text-white mt-1">{faturaData.filter(f => f.durum === 'Gecikmiş').reduce((acc, f) => acc + f.tutar, 0).toLocaleString('tr-TR')} ₺</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Fatura no, sakin veya birim ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={tipFilter} onChange={(e) => setTipFilter(e.target.value)} options={[{ value: '', label: 'Tüm Tipler' }, ...faturalar.map(t => ({ value: t, label: t }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, { value: 'Ödendi', label: 'Ödendi' }, { value: 'Bekliyor', label: 'Bekliyor' }, { value: 'Gecikmiş', label: 'Gecikmiş' }]} className="w-32" />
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Fatura Detayı" size="md">
        {selectedFatura && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-gray-700">
              {getTipIcon(selectedFatura.tip)}
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedFatura.faturaNo}</h3>
                <p className="text-gray-400">{selectedFatura.tip} Faturası</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Sakin</div><div className="font-medium text-white">{selectedFatura.sakin}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Birim</div><div className="font-medium text-white">{selectedFatura.birim}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Dönem</div><div className="font-medium text-white">{selectedFatura.donem}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Tutar</div><div className="font-medium text-white text-xl">{selectedFatura.tutar.toLocaleString('tr-TR')} ₺</div></div>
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
