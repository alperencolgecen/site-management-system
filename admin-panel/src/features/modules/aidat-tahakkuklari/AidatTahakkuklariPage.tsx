import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Calendar, DollarSign, TrendingUp, Users, FileText, CheckCircle, Clock, AlertCircle, Download, RefreshCw } from 'lucide-react';

export default function AidatTahakkuklariPage() {
  const [search, setSearch] = useState('');
  const [donemFilter, setDonemFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTahakkuk, setSelectedTahakkuk] = useState<any>(null);

  const tahakkukData = [
    { id: 1, donem: 'Ocak 2024', birim: 'A-101', sakin: 'Ali Veli', site: 'Güneş Sitesi', tutar: 850, gecikme: 0, durum: 'Tahakkuk Edildi', tahakkukTarihi: '01.01.2024', odemeTarihi: null, borcOncesi: 0, aciklama: 'Standart aidat + su bedeli' },
    { id: 2, donem: 'Ocak 2024', birim: 'B-202', sakin: 'Fatma Yılmaz', site: 'Güneş Sitesi', tutar: 750, gecikme: 0, durum: 'Tahakkuk Edildi', tahakkukTarihi: '01.01.2024', odemeTarihi: '10.01.2024', borcOncesi: 0, aciklama: 'Standart aidat' },
    { id: 3, donem: 'Ocak 2024', birim: 'C-305', sakin: 'Hasan Demir', site: 'Orman Sitesi', tutar: 920, gecikme: 45, durum: 'Ödendi', tahakkukTarihi: '01.01.2024', odemeTarihi: '12.01.2024', borcOncesi: 120, aciklama: 'Standart aidat + otopark + gecikme' },
    { id: 4, donem: 'Ocak 2024', birim: 'D-501', sakin: 'Ayşe Kaya', site: 'Yıldız Residence', tutar: 1100, gecikme: 0, durum: 'Bekliyor', tahakkukTarihi: '01.01.2024', odemeTarihi: null, borcOncesi: 250, aciklama: 'Standart aidat + asansör bakım' },
    { id: 5, donem: 'Aralık 2023', birim: 'A-101', sakin: 'Ali Veli', site: 'Güneş Sitesi', tutar: 800, gecikme: 0, durum: 'Ödendi', tahakkukTarihi: '01.12.2023', odemeTarihi: '28.12.2023', borcOncesi: 0, aciklama: 'Standart aidat' },
    { id: 6, donem: 'Aralık 2023', birim: 'B-202', sakin: 'Fatma Yılmaz', site: 'Güneş Sitesi', tutar: 750, gecikme: 30, durum: 'Ödendi', tahakkukTarihi: '01.12.2023', odemeTarihi: '05.01.2024', borcOncesi: 50, aciklama: 'Standart aidat + gecikme' },
    { id: 7, donem: 'Kasım 2023', birim: 'A-101', sakin: 'Ali Veli', site: 'Güneş Sitesi', tutar: 800, gecikme: 0, durum: 'Ödendi', tahakkukTarihi: '01.11.2023', odemeTarihi: '25.11.2023', borcOncesi: 0, aciklama: 'Standart aidat' },
    { id: 8, donem: 'Şubat 2024', birim: 'A-101', sakin: 'Ali Veli', site: 'Güneş Sitesi', tutar: 850, gecikme: 0, durum: 'Tahakkuk Bekleniyor', tahakkukTarihi: '01.02.2024', odemeTarihi: null, borcOncesi: 0, aciklama: 'Standart aidat + su bedeli' },
  ];

  const filteredData = tahakkukData.filter(t => {
    const matchesSearch = t.sakin.toLowerCase().includes(search.toLowerCase()) ||
                         t.birim.toLowerCase().includes(search.toLowerCase()) ||
                         t.site.toLowerCase().includes(search.toLowerCase());
    const matchesDonem = !donemFilter || t.donem === donemFilter;
    const matchesDurum = !durumFilter || t.durum === durumFilter;
    return matchesSearch && matchesDonem && matchesDurum;
  });

  const stats = {
    toplam: tahakkukData.length,
    tahakkukEdildi: tahakkukData.filter(t => t.durum === 'Tahakkuk Edildi').length,
    odenen: tahakkukData.filter(t => t.durum === 'Ödendi').length,
    bekleyen: tahakkukData.filter(t => t.durum === 'Bekliyor').length,
    toplamTutar: tahakkukData.reduce((acc, t) => acc + t.tutar + t.gecikme, 0),
    tahsilEdilen: tahakkukData.filter(t => t.durum === 'Ödendi').reduce((acc, t) => acc + t.tutar + t.gecikme, 0),
    beklenenTutar: tahakkukData.filter(t => t.durum !== 'Ödendi').reduce((acc, t) => acc + t.tutar + t.gecikme, 0),
  };

  const donemler = [...new Set(tahakkukData.map(t => t.donem))];

  const getDurumColor = (d: string) => {
    switch (d) {
      case 'Ödendi': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Tahakkuk Edildi': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Bekliyor': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Tahakkuk Bekleniyor': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const columns = [
    { key: 'bilgi', title: 'Bilgi' },
    { key: 'tutar', title: 'Tutar' },
    { key: 'tarihler', title: 'Tarihler' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(t => ({
    bilgi: (
      <div>
        <div className="font-medium text-white">{t.sakin} • {t.birim}</div>
        <div className="text-sm text-gray-500">{t.site} • {t.donem}</div>
      </div>
    ),
    tutar: (
      <div className="text-sm">
        <div className="font-semibold text-white">{(t.tutar + t.gecikme).toLocaleString('tr-TR')} ₺</div>
        {t.gecikme > 0 && <div className="text-xs text-red-400">+{t.gecikme} ₺ gecikme</div>}
        {t.borcOncesi > 0 && <div className="text-xs text-amber-400">Önceki borç: {t.borcOncesi} ₺</div>}
      </div>
    ),
    tarihler: (
      <div className="text-sm">
        <div className="text-gray-400 flex items-center gap-1"><Calendar className="w-3 h-3" /> {t.tahakkukTarihi}</div>
        {t.odemeTarihi && <div className="text-green-400 text-xs">Ödeme: {t.odemeTarihi}</div>}
      </div>
    ),
    durum: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDurumColor(t.durum)}`}>
        {t.durum === 'Ödendi' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         t.durum === 'Tahakkuk Edildi' ? <FileText className="w-3 h-3 mr-1" /> :
         t.durum === 'Bekliyor' ? <Clock className="w-3 h-3 mr-1" /> :
         <AlertCircle className="w-3 h-3 mr-1" />}
        {t.durum}
      </span>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedTahakkuk(t); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        {t.durum === 'Bekliyor' && (
          <Button variant="ghost" size="sm" className="text-green-400">
            <DollarSign className="w-4 h-4" />
          </Button>
        )}
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Aidat Tahakkukları</h1>
          <p className="text-gray-400 mt-1">Aidat tahakkuklarını ve ödemeleri yönetin</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>Rapor</Button>
          <Button variant="secondary" leftIcon={<RefreshCw className="w-4 h-4" />}>Otomatik Tahakkuk</Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Manuel Tahakkuk</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Kayıt</div>
          <div className="text-lg font-semibold text-white mt-1">{stats.toplamTutar.toLocaleString('tr-TR')} ₺</div>
        </Card>
        <Card className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
          <div className="text-2xl font-bold text-indigo-400">{stats.tahakkukEdildi}</div>
          <div className="text-sm text-gray-400">Tahakkuk Edildi</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.odenen}</div>
          <div className="text-sm text-gray-400">Ödendi</div>
          <div className="text-lg font-semibold text-white mt-1">{stats.tahsilEdilen.toLocaleString('tr-TR')} ₺</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.bekleyen}</div>
          <div className="text-sm text-gray-400">Bekleyen</div>
          <div className="text-lg font-semibold text-white mt-1">{stats.beklenenTutar.toLocaleString('tr-TR')} ₺</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Sakin, birim veya site ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={donemFilter} onChange={(e) => setDonemFilter(e.target.value)} options={[{ value: '', label: 'Tüm Dönemler' }, ...donemler.map(d => ({ value: d, label: d }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, { value: 'Tahakkuk Edildi', label: 'Tahakkuk Edildi' }, { value: 'Ödendi', label: 'Ödendi' }, { value: 'Bekliyor', label: 'Bekliyor' }, { value: 'Tahakkuk Bekleniyor', label: 'Tahakkuk Bekleniyor' }]} className="w-44" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Tahakkuk Detayı" size="md">
        {selectedTahakkuk && (
          <div className="space-y-4">
            <div className="pb-4 border-b border-gray-700">
              <h3 className="text-xl font-semibold text-white">{selectedTahakkuk.sakin} • {selectedTahakkuk.birim}</h3>
              <p className="text-gray-400">{selectedTahakkuk.site} • {selectedTahakkuk.donem}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Aidat Tutarı</div><div className="font-medium text-white">{selectedTahakkuk.tutar.toLocaleString('tr-TR')} ₺</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Gecikme</div><div className="font-medium text-white text-red-400">{selectedTahakkuk.gecikme} ₺</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Toplam</div><div className="font-medium text-white text-lg">{(selectedTahakkuk.tutar + selectedTahakkuk.gecikme).toLocaleString('tr-TR')} ₺</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Durum</div><div className="font-medium text-white">{selectedTahakkuk.durum}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Tahakkuk Tarihi</div><div className="font-medium text-white">{selectedTahakkuk.tahakkukTarihi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Ödeme Tarihi</div><div className="font-medium text-white">{selectedTahakkuk.odemeTarihi || '-'}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-1">Açıklama</div>
              <div className="text-white">{selectedTahakkuk.aciklama}</div>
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
