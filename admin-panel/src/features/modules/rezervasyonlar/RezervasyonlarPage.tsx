import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Calendar, Clock, User, Home, CheckCircle, XCircle, Clock3 } from 'lucide-react';

export default function RezervasyonlarPage() {
  const [search, setSearch] = useState('');
  const [tesisFilter, setTesisFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRez, setSelectedRez] = useState<any>(null);

  const rezData = [
    { id: 1, tesis: 'Yüzme Havuzu', tip: 'Spor', sakin: 'Ali Veli', birim: 'A-101', site: 'Güneş Sitesi', tarih: '15.01.2024', saat: '10:00-11:00', kisi: 2, durum: 'Onaylandı', olusturma: '10.01.2024' },
    { id: 2, tesis: 'Spor Salonu', tip: 'Fitness', sakin: 'Fatma Yılmaz', birim: 'B-202', site: 'Deniz Sitesi', tarih: '15.01.2024', saat: '18:00-19:00', kisi: 1, durum: 'Onaylandı', olusturma: '12.01.2024' },
    { id: 3, tesis: 'Sauna', tip: 'Spa', sakin: 'Hasan Demir', birim: 'C-305', site: 'Orman Sitesi', tarih: '16.01.2024', saat: '20:00-21:00', kisi: 1, durum: 'Bekliyor', olusturma: '14.01.2024' },
    { id: 4, tesis: 'Tenis Kortu', tip: 'Spor', sakin: 'Ayşe Kaya', birim: 'A-205', site: 'Güneş Sitesi', tarih: '17.01.2024', saat: '16:00-17:00', kisi: 4, durum: 'Onaylandı', olusturma: '13.01.2024' },
    { id: 5, tesis: 'Kapalı Havuz', tip: 'Spor', sakin: 'Mehmet Demir', birim: 'C-305', site: 'Orman Sitesi', tarih: '15.01.2024', saat: '14:00-15:00', kisi: 3, durum: 'İptal', olusturma: '11.01.2024' },
    { id: 6, tesis: 'Pilates Stüdyosu', tip: 'Fitness', sakin: 'Zeynep Çelik', birim: 'E-102', site: 'Ege Park', tarih: '18.01.2024', saat: '09:00-10:00', kisi: 1, durum: 'Onaylandı', olusturma: '15.01.2024' },
  ];

  const filteredData = rezData.filter(r => {
    const matchesSearch = r.tesis.toLowerCase().includes(search.toLowerCase()) || r.sakin.toLowerCase().includes(search.toLowerCase());
    const matchesTesis = !tesisFilter || r.tesis === tesisFilter;
    const matchesDurum = !durumFilter || r.durum === durumFilter;
    return matchesSearch && matchesTesis && matchesDurum;
  });

  const stats = {
    toplam: rezData.length,
    onaylandi: rezData.filter(r => r.durum === 'Onaylandı').length,
    bekliyor: rezData.filter(r => r.durum === 'Bekliyor').length,
    iptal: rezData.filter(r => r.durum === 'İptal').length,
    bugun: rezData.filter(r => r.tarih === '15.01.2024').length,
  };

  const tesisler = [...new Set(rezData.map(r => r.tesis))];

  const getDurumColor = (d: string) => {
    switch (d) {
      case 'Onaylandı': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Bekliyor': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'İptal': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const columns = [
    { key: 'tesis', title: 'Tesis' },
    { key: 'sakin', title: 'Sakin' },
    { key: 'zaman', title: 'Zaman' },
    { key: 'kisi', title: 'Kişi' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(r => ({
    tesis: (
      <div>
        <div className="font-medium text-white">{r.tesis}</div>
        <div className="text-sm text-gray-500">{r.tip} • {r.site}</div>
      </div>
    ),
    sakin: (
      <div>
        <div className="text-white">{r.sakin}</div>
        <div className="text-sm text-gray-500">{r.birim}</div>
      </div>
    ),
    zaman: (
      <div className="text-sm">
        <div className="text-gray-400 flex items-center gap-1"><Calendar className="w-3 h-3" /> {r.tarih}</div>
        <div className="text-gray-500 flex items-center gap-1"><Clock className="w-3 h-3" /> {r.saat}</div>
      </div>
    ),
    kisi: <span className="text-gray-400">{r.kisi} kişi</span>,
    durum: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDurumColor(r.durum)}`}>
        {r.durum === 'Onaylandı' ? <CheckCircle className="w-3 h-3 mr-1" /> : r.durum === 'Bekliyor' ? <Clock3 className="w-3 h-3 mr-1" /> : <XCircle className="w-3 h-3 mr-1" />}
        {r.durum}
      </span>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedRez(r); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        {r.durum === 'Bekliyor' && (
          <Button variant="ghost" size="sm" className="text-green-400">
            <CheckCircle className="w-4 h-4" />
          </Button>
        )}
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Rezervasyon Yönetimi</h1>
          <p className="text-gray-400 mt-1">Tesis rezervasyonlarını takip edin</p>
        </div>
        <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Yeni Rezervasyon</Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.onaylandi}</div>
          <div className="text-sm text-gray-400">Onaylandı</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.bekliyor}</div>
          <div className="text-sm text-gray-400">Bekliyor</div>
        </Card>
        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="text-2xl font-bold text-red-400">{stats.iptal}</div>
          <div className="text-sm text-gray-400">İptal</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.bugun}</div>
          <div className="text-sm text-gray-400">Bugün</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Tesis veya sakin ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={tesisFilter} onChange={(e) => setTesisFilter(e.target.value)} options={[{ value: '', label: 'Tüm Tesisler' }, ...tesisler.map(t => ({ value: t, label: t }))]} className="w-44" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, { value: 'Onaylandı', label: 'Onaylandı' }, { value: 'Bekliyor', label: 'Bekliyor' }, { value: 'İptal', label: 'İptal' }]} className="w-36" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Rezervasyon Detayı" size="md">
        {selectedRez && (
          <div className="space-y-4">
            <div className="pb-4 border-b border-gray-700">
              <h3 className="text-xl font-semibold text-white">{selectedRez.tesis}</h3>
              <p className="text-gray-400">{selectedRez.site}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Sakin</div><div className="font-medium text-white">{selectedRez.sakin}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Birim</div><div className="font-medium text-white">{selectedRez.birim}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Tarih</div><div className="font-medium text-white">{selectedRez.tarih}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Saat</div><div className="font-medium text-white">{selectedRez.saat}</div></div>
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
