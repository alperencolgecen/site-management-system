import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Home, Building, Users, CheckCircle, XCircle, HomeIcon } from 'lucide-react';

export default function BirimlerPage() {
  const [search, setSearch] = useState('');
  const [siteFilter, setSiteFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBirim, setSelectedBirim] = useState<any>(null);

  // Gerçekçi birim verileri
  const birimData = [
    { id: 1, birimNo: 'A-101', site: 'Güneş Sitesi', blok: 'A Blok', tip: 'Daire', kat: 1, metrekare: 120, odaSayisi: '3+1', durum: 'Dolu', sakin: 'Ali Veli', girisTarihi: '01.01.2020', aidat: 500 },
    { id: 2, birimNo: 'A-102', site: 'Güneş Sitesi', blok: 'A Blok', tip: 'Daire', kat: 1, metrekare: 95, odaSayisi: '2+1', durum: 'Boş', sakin: null, girisTarihi: null, aidat: 450 },
    { id: 3, birimNo: 'A-201', site: 'Güneş Sitesi', blok: 'A Blok', tip: 'Daire', kat: 2, metrekare: 140, odaSayisi: '4+1', durum: 'Dolu', sakin: 'Fatma Yılmaz', girisTarihi: '15.06.2021', aidat: 600 },
    { id: 4, birimNo: 'B-101', site: 'Deniz Sitesi', blok: 'B Blok', tip: 'Dubleks', kat: 1, metrekare: 180, odaSayisi: '5+2', durum: 'Dolu', sakin: 'Mehmet Demir', girisTarihi: '20.09.2019', aidat: 800 },
    { id: 5, birimNo: 'B-102', site: 'Deniz Sitesi', blok: 'B Blok', tip: 'Daire', kat: 1, metrekare: 110, odaSayisi: '3+1', durum: 'Dolu', sakin: 'Ayşe Kaya', girisTarihi: '10.03.2022', aidat: 550 },
    { id: 6, birimNo: 'C-301', site: 'Orman Sitesi', blok: 'C Blok', tip: 'Penthouse', kat: 5, metrekare: 250, odaSayisi: '6+2', durum: 'Dolu', sakin: 'Hasan Öztürk', girisTarihi: '01.01.2023', aidat: 1200 },
    { id: 7, birimNo: 'D-101', site: 'Orman Sitesi', blok: 'D Blok', tip: 'Daire', kat: 1, metrekare: 100, odaSayisi: '2+1', durum: 'Kirada', sakin: 'Zeynep Çelik (Kiracı)', girisTarihi: '15.07.2020', aidat: 500 },
  ];

  const filteredData = birimData.filter(b => {
    const matchesSearch = b.birimNo.toLowerCase().includes(search.toLowerCase()) ||
                         (b.sakin && b.sakin.toLowerCase().includes(search.toLowerCase()));
    const matchesSite = !siteFilter || b.site === siteFilter;
    const matchesDurum = !durumFilter || b.durum === durumFilter;
    return matchesSearch && matchesSite && matchesDurum;
  });

  const stats = {
    toplam: birimData.length,
    dolu: birimData.filter(b => b.durum === 'Dolu').length,
    bos: birimData.filter(b => b.durum === 'Boş').length,
    kirada: birimData.filter(b => b.durum === 'Kirada').length,
    dolulukOrani: Math.round((birimData.filter(b => b.durum === 'Dolu').length / birimData.length) * 100),
  };

  const siteler = [...new Set(birimData.map(b => b.site))];

  const columns = [
    { key: 'birim', title: 'Birim' },
    { key: 'siteBlok', title: 'Site / Blok' },
    { key: 'ozellikler', title: 'Özellikler' },
    { key: 'aidat', title: 'Aidat' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(b => ({
    birim: (
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${b.durum === 'Dolu' ? 'bg-emerald-500/20' : b.durum === 'Kirada' ? 'bg-blue-500/20' : 'bg-gray-500/20'}`}>
          <HomeIcon className={`w-5 h-5 ${b.durum === 'Dolu' ? 'text-emerald-400' : b.durum === 'Kirada' ? 'text-blue-400' : 'text-gray-400'}`} />
        </div>
        <div>
          <div className="font-medium text-white">{b.birimNo}</div>
          <div className="text-sm text-gray-500">{b.tip}</div>
        </div>
      </div>
    ),
    siteBlok: (
      <div>
        <div className="text-white">{b.site}</div>
        <div className="text-sm text-gray-500">{b.blok} • {b.kat}. Kat</div>
      </div>
    ),
    ozellikler: (
      <div className="text-sm text-gray-400">
        <div>{b.metrekare} m² • {b.odaSayisi}</div>
        <div className="text-gray-500">{b.sakin || 'Boş'}</div>
      </div>
    ),
    aidat: <span className="font-medium text-white">{b.aidat.toLocaleString('tr-TR')} ₺</span>,
    durum: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
          b.durum === 'Dolu' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
          b.durum === 'Kirada' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
          'bg-gray-500/20 text-gray-400 border-gray-500/30'
        }`}>
        {b.durum === 'Dolu' ? <CheckCircle className="w-3 h-3 mr-1" /> : b.durum === 'Boş' ? <Home className="w-3 h-3 mr-1" /> : <Users className="w-3 h-3 mr-1" />}
        {b.durum}
      </span>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedBirim(b); setIsModalOpen(true); }}>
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
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Birim Yönetimi</h1>
          <p className="text-gray-400 mt-1">Tüm site birimlerini yönetin</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>Dışa Aktar</Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Yeni Birim</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-3xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Birim</div>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border-emerald-500/30">
          <div className="text-3xl font-bold text-emerald-400">{stats.dolu}</div>
          <div className="text-sm text-gray-400">Dolu Birim</div>
        </Card>
        <Card className="bg-gradient-to-br from-gray-600/20 to-slate-600/20 border-gray-500/30">
          <div className="text-3xl font-bold text-gray-400">{stats.bos}</div>
          <div className="text-sm text-gray-400">Boş Birim</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-3xl font-bold text-purple-400">%{stats.dolulukOrani}</div>
          <div className="text-sm text-gray-400">Doluluk Oranı</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Birim no veya sakin ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={siteFilter} onChange={(e) => setSiteFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, ...siteler.map(s => ({ value: s, label: s }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, { value: 'Dolu', label: 'Dolu' }, { value: 'Boş', label: 'Boş' }, { value: 'Kirada', label: 'Kirada' }]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Birim Detayları">
        {selectedBirim && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${selectedBirim.durum === 'Dolu' ? 'bg-emerald-500/20' : 'bg-gray-500/20'}`}>
                <HomeIcon className={`w-8 h-8 ${selectedBirim.durum === 'Dolu' ? 'text-emerald-400' : 'text-gray-400'}`} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedBirim.birimNo}</h3>
                <p className="text-gray-400">{selectedBirim.site} • {selectedBirim.blok}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Tip</div><div className="font-medium text-white">{selectedBirim.tip}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kat</div><div className="font-medium text-white">{selectedBirim.kat}. Kat</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">m²</div><div className="font-medium text-white">{selectedBirim.metrekare} m²</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Aidat</div><div className="font-medium text-white">{selectedBirim.aidat.toLocaleString('tr-TR')} ₺</div></div>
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
