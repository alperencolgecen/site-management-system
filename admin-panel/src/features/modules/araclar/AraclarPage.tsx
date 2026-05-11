import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Car, Calendar, User, Home, CheckCircle, XCircle } from 'lucide-react';

export default function AraclarPage() {
  const [search, setSearch] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedArac, setSelectedArac] = useState<any>(null);

  const aracData = [
    { id: 1, plaka: '34 ABC 123', marka: 'Toyota', model: 'Corolla', yil: 2020, renk: 'Beyaz', tip: 'Otomobil', sakin: 'Ali Veli', birim: 'A-101', site: 'Güneş Sitesi', girisTarihi: '01.01.2020', durum: 'Aktif' },
    { id: 2, plaka: '34 XYZ 789', marka: 'BMW', model: '320i', yil: 2022, renk: 'Siyah', tip: 'Otomobil', sakin: 'Fatma Yılmaz', birim: 'B-202', site: 'Deniz Sitesi', girisTarihi: '15.06.2021', durum: 'Aktif' },
    { id: 3, plaka: '06 DEF 456', marka: 'Mercedes', model: 'C200', yil: 2021, renk: 'Gri', tip: 'Otomobil', sakin: 'Mehmet Demir', birim: 'C-305', site: 'Orman Sitesi', girisTarihi: '20.09.2019', durum: 'Aktif' },
    { id: 4, plaka: '34 JKL 321', marka: 'Ford', model: 'Focus', yil: 2019, renk: 'Mavi', tip: 'Otomobil', sakin: 'Hasan Öztürk', birim: 'D-501', site: 'Yıldız Residence', girisTarihi: '01.01.2023', durum: 'Aktif' },
    { id: 5, plaka: '35 STU 543', marka: 'Honda', model: 'Civic', yil: 2023, renk: 'Kırmızı', tip: 'Otomobil', sakin: 'Elif Koç', birim: 'B-105', site: 'Deniz Sitesi', girisTarihi: '05.02.2022', durum: 'Aktif' },
  ];

  const filteredData = aracData.filter(a => {
    const matchesSearch = a.plaka.toLowerCase().includes(search.toLowerCase()) ||
                         a.sakin.toLowerCase().includes(search.toLowerCase()) ||
                         a.marka.toLowerCase().includes(search.toLowerCase());
    const matchesTip = !tipFilter || a.tip === tipFilter;
    return matchesSearch && matchesTip;
  });

  const stats = {
    toplam: aracData.length,
    otomobil: aracData.filter(a => a.tip === 'Otomobil').length,
    suv: aracData.filter(a => a.tip === 'SUV').length,
    motorsiklet: aracData.filter(a => a.tip === 'Motorsiklet').length,
  };

  const tipler = [...new Set(aracData.map(a => a.tip))];

  const columns = [
    { key: 'arac', title: 'Araç' },
    { key: 'plaka', title: 'Plaka' },
    { key: 'sahip', title: 'Sahip' },
    { key: 'site', title: 'Site' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(a => ({
    arac: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white">
          <Car className="w-5 h-5" />
        </div>
        <div>
          <div className="font-medium text-white">{a.marka} {a.model}</div>
          <div className="text-sm text-gray-500">{a.yil} • {a.renk}</div>
        </div>
      </div>
    ),
    plaka: <span className="font-mono font-semibold text-white text-lg">{a.plaka}</span>,
    sahip: (
      <div>
        <div className="text-white">{a.sakin}</div>
        <div className="text-sm text-gray-500">{a.birim}</div>
      </div>
    ),
    site: <span className="text-gray-400">{a.site}</span>,
    durum: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        a.durum === 'Aktif' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
      }`}>
        <CheckCircle className="w-3 h-3 mr-1" />
        {a.durum}
      </span>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedArac(a); setIsModalOpen(true); }}>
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
          <h1 className="text-2xl font-bold text-white">Araç Yönetimi</h1>
          <p className="text-gray-400 mt-1">Site araçlarını takip edin</p>
        </div>
        <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Yeni Araç</Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-3xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Araç</div>
        </Card>
        <Card className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
          <div className="text-3xl font-bold text-indigo-400">{stats.otomobil}</div>
          <div className="text-sm text-gray-400">Otomobil</div>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border-emerald-500/30">
          <div className="text-3xl font-bold text-emerald-400">{stats.suv}</div>
          <div className="text-sm text-gray-400">SUV</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-3xl font-bold text-amber-400">{stats.motorsiklet}</div>
          <div className="text-sm text-gray-400">Motorsiklet</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Plaka, marka veya sakin ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={tipFilter} onChange={(e) => setTipFilter(e.target.value)} options={[{ value: '', label: 'Tüm Tipler' }, ...tipler.map(t => ({ value: t, label: t }))]} className="w-40" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Araç Detayı" size="md">
        {selectedArac && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white">
                <Car className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedArac.marka} {selectedArac.model}</h3>
                <p className="font-mono text-gray-400">{selectedArac.plaka}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Yıl</div><div className="font-medium text-white">{selectedArac.yil}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Renk</div><div className="font-medium text-white">{selectedArac.renk}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Sahip</div><div className="font-medium text-white">{selectedArac.sakin}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Site</div><div className="font-medium text-white">{selectedArac.site}</div></div>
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
