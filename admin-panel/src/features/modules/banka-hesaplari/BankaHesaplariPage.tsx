import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, CreditCard, TrendingUp, TrendingDown, DollarSign, Building, CheckCircle, AlertCircle, Download, RefreshCw, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function BankaHesaplariPage() {
  const [search, setSearch] = useState('');
  const [bankaFilter, setBankaFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedHesap, setSelectedHesap] = useState<any>(null);

  const hesapData = [
    { id: 1, banka: 'Garanti', hesapadi: 'Site Genel Hesabı', iban: 'TR12 0006 1005 1978 6457 8413 26', bakiye: 150000, durum: 'Aktif', hesapTipi: 'Vadesiz', sube: 'Levent Şubesi', acilis: '01.01.2023', sonIslem: '15.01.2024', gunlukLimit: 500000, aylikIslem: 45, aciklama: 'Site genel gelir ve giderleri' },
    { id: 2, banka: 'Ziraat', hesapadi: 'Aidat Tahsilat Hesabı', iban: 'TR45 0001 0024 5678 9012 3456 7890', bakiye: 75000, durum: 'Aktif', hesapTipi: 'Vadesiz', sube: 'Maslak Şubesi', acilis: '15.02.2023', sonIslem: '14.01.2024', gunlukLimit: 300000, aylikIslem: 120, aciklama: 'Sadece aidat tahsilatları' },
    { id: 3, banka: 'İş Bankası', hesapadi: 'Fatura Ödeme Hesabı', iban: 'TR78 0006 4005 1111 2222 3333 4444', bakiye: 25000, durum: 'Aktif', hesapTipi: 'Vadesiz', sube: 'Kadıköy Şubesi', acilis: '20.03.2023', sonIslem: '13.01.2024', gunlukLimit: 200000, aylikIslem: 35, aciklama: 'Fatura ödemeleri için' },
    { id: 4, banka: 'Akbank', hesapadi: 'Acil Durum Fonu', iban: 'TR33 0004 6007 8888 9999 0000 1111', bakiye: 50000, durum: 'Aktif', hesapTipi: 'Vadeli', sube: 'Beşiktaş Şubesi', acilis: '10.06.2023', sonIslem: '10.01.2024', gunlukLimit: 100000, aylikIslem: 12, aciklama: 'Acil durumlar için birikim' },
    { id: 5, banka: 'QNB Finansbank', hesapadi: 'Bakım Onarım Hesabı', iban: 'TR67 0009 1001 5555 6666 7777 8888', bakiye: 35000, durum: 'Aktif', hesapTipi: 'Vadesiz', sube: 'Etiler Şubesi', acilis: '05.09.2023', sonIslem: '12.01.2024', gunlukLimit: 150000, aylikIslem: 28, aciklama: 'Bakım ve onarım harcamaları' },
    { id: 6, banka: 'Denizbank', hesapadi: 'Eski Site Hesabı', iban: 'TR90 0013 0008 3333 4444 5555 6666', bakiye: 5000, durum: 'Pasif', hesapTipi: 'Vadesiz', sube: 'Şişli Şubesi', acilis: '01.01.2022', sonIslem: '30.11.2023', gunlukLimit: 0, aylikIslem: 0, aciklama: 'Kullanılmıyor' },
  ];

  const filteredData = hesapData.filter(h => {
    const matchesSearch = h.banka.toLowerCase().includes(search.toLowerCase()) ||
                         h.hesapadi.toLowerCase().includes(search.toLowerCase()) ||
                         h.iban.includes(search);
    const matchesBanka = !bankaFilter || h.banka === bankaFilter;
    const matchesDurum = !durumFilter || h.durum === durumFilter;
    return matchesSearch && matchesBanka && matchesDurum;
  });

  const stats = {
    toplamHesap: hesapData.length,
    aktifHesap: hesapData.filter(h => h.durum === 'Aktif').length,
    pasifHesap: hesapData.filter(h => h.durum === 'Pasif').length,
    toplamBakiye: hesapData.reduce((acc, h) => acc + h.bakiye, 0),
    aktifBakiye: hesapData.filter(h => h.durum === 'Aktif').reduce((acc, h) => acc + h.bakiye, 0),
    aylikIslem: hesapData.reduce((acc, h) => acc + h.aylikIslem, 0),
  };

  const bankalar = [...new Set(hesapData.map(h => h.banka))];

  const getBankaColor = (banka: string) => {
    const colors: { [key: string]: string } = {
      'Garanti': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Ziraat': 'bg-red-500/20 text-red-400 border-red-500/30',
      'İş Bankası': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Akbank': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'QNB Finansbank': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      'Denizbank': 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    };
    return colors[banka] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  const columns = [
    { key: 'hesap', title: 'Hesap' },
    { key: 'iban', title: 'IBAN' },
    { key: 'bakiye', title: 'Bakiye' },
    { key: 'detay', title: 'Detay' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(h => ({
    hesap: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
          <CreditCard className="w-5 h-5" />
        </div>
        <div>
          <div className="font-medium text-white">{h.hesapadi}</div>
          <div className="text-sm text-gray-500">{h.hesapTipi} • {h.sube}</div>
        </div>
      </div>
    ),
    iban: (
      <div className="font-mono text-sm">
        <div className="text-white">{h.iban.slice(0, 4)} **** **** **** {h.iban.slice(-4)}</div>
        <div className="text-gray-500 text-xs">{h.banka}</div>
      </div>
    ),
    bakiye: (
      <div>
        <div className="font-semibold text-white">{h.bakiye.toLocaleString('tr-TR')} ₺</div>
        <div className="text-xs text-gray-500">Günlük limit: {h.gunlukLimit.toLocaleString('tr-TR')} ₺</div>
      </div>
    ),
    detay: (
      <div className="text-sm">
        <div className="text-gray-400">Son işlem: {h.sonIslem}</div>
        <div className="text-gray-500">{h.aylikIslem} işlem/ay</div>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedHesap(h); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Download className="w-4 h-4" />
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
          <h1 className="text-2xl font-bold text-white">Banka Hesapları</h1>
          <p className="text-gray-400 mt-1">Site banka hesaplarını ve finansal akışı yönetin</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>Rapor</Button>
          <Button variant="secondary" leftIcon={<RefreshCw className="w-4 h-4" />}>Senkronizasyon</Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Yeni Hesap</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamBakiye.toLocaleString('tr-TR')}</div>
          <div className="text-sm text-gray-400">Toplam Bakiye</div>
          <div className="text-lg font-semibold text-green-400 mt-1">{stats.toplamHesap} hesap</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-blue-400">{stats.aktifHesap}</div>
          <div className="text-sm text-gray-400">Aktif Hesap</div>
          <div className="text-lg font-semibold text-white mt-1">{stats.aktifBakiye.toLocaleString('tr-TR')} ₺</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.aylikIslem}</div>
          <div className="text-sm text-gray-400">Aylık İşlem</div>
        </Card>
        <Card className="bg-gradient-to-br from-gray-600/20 to-slate-600/20 border-gray-500/30">
          <div className="text-2xl font-bold text-gray-400">{stats.pasifHesap}</div>
          <div className="text-sm text-gray-400">Pasif Hesap</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Banka, hesap adı veya IBAN ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={bankaFilter} onChange={(e) => setBankaFilter(e.target.value)} options={[{ value: '', label: 'Tüm Bankalar' }, ...bankalar.map(b => ({ value: b, label: b }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, { value: 'Aktif', label: 'Aktif' }, { value: 'Pasif', label: 'Pasif' }]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Hesap Detayı" size="md">
        {selectedHesap && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
                <CreditCard className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedHesap.hesapadi}</h3>
                <p className="text-gray-400">{selectedHesap.banka} • {selectedHesap.sube}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">IBAN</div><div className="font-medium text-white font-mono">{selectedHesap.iban}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Hesap Tipi</div><div className="font-medium text-white">{selectedHesap.hesapTipi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Bakiye</div><div className="font-medium text-white text-lg">{selectedHesap.bakiye.toLocaleString('tr-TR')} ₺</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Günlük Limit</div><div className="font-medium text-white">{selectedHesap.gunlukLimit.toLocaleString('tr-TR')} ₺</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Açılış</div><div className="font-medium text-white">{selectedHesap.acilis}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Son İşlem</div><div className="font-medium text-white">{selectedHesap.sonIslem}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-1">Açıklama</div>
              <div className="text-white">{selectedHesap.aciklama}</div>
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
