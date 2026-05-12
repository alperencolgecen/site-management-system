import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, PawPrint, Calendar, User, Home, CheckCircle } from 'lucide-react';

export default function EvcilHayvanlarPage() {
  const [search, setSearch] = useState('');
  const [turFilter, setTurFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedHayvan, setSelectedHayvan] = useState<any>(null);

  const hayvanData = [
    { id: 1, ad: 'Karabaş', tur: 'Köpek', cins: 'Golden Retriever', yas: 3, sakin: 'Ali Veli', birim: 'A-101', site: 'Güneş Sitesi', kayitTarihi: '01.03.2021', durum: 'Aktif', asilar: 'Tam', ozelNot: 'Çocuklarla çok iyi anlaşır' },
    { id: 2, ad: 'Mırmır', tur: 'Kedi', cins: 'Tekir', yas: 2, sakin: 'Fatma Yılmaz', birim: 'B-202', site: 'Deniz Sitesi', kayitTarihi: '15.07.2022', durum: 'Aktif', asilar: 'Tam', ozelNot: 'Dışarı çıkmaz' },
    { id: 3, ad: 'Boncuk', tur: 'Kuş', cins: 'Muhabbet Kuşu', yas: 1, sakin: 'Hasan Öztürk', birim: 'D-501', site: 'Yıldız Residence', kayitTarihi: '10.01.2023', durum: 'Aktif', asilar: '-', ozelNot: 'Konuşmayı öğreniyor' },
    { id: 4, ad: 'Zeytin', tur: 'Kedi', cins: 'British Shorthair', yas: 4, sakin: 'Zeynep Çelik', birim: 'E-102', site: 'Ege Park', kayitTarihi: '20.05.2020', durum: 'Aktif', asilar: 'Tam', ozelNot: 'Sakin bir kedi' },
    { id: 5, ad: 'Rex', tur: 'Köpek', cins: 'German Shepherd', yas: 5, sakin: 'Can Aydın', birim: 'A-305', site: 'Güneş Sitesi', kayitTarihi: '01.01.2019', durum: 'Aktif', asilar: 'Tam', ozelNot: 'Eğitimli koruma köpeği' },
  ];

  const filteredData = hayvanData.filter(h => {
    const matchesSearch = h.ad.toLowerCase().includes(search.toLowerCase()) || h.sakin.toLowerCase().includes(search.toLowerCase());
    const matchesTur = !turFilter || h.tur === turFilter;
    return matchesSearch && matchesTur;
  });

  const stats = {
    toplam: hayvanData.length,
    kopek: hayvanData.filter(h => h.tur === 'Köpek').length,
    kedi: hayvanData.filter(h => h.tur === 'Kedi').length,
    kus: hayvanData.filter(h => h.tur === 'Kuş').length,
  };

  const turler = [...new Set(hayvanData.map(h => h.tur))];

  const getTurEmoji = (tur: string) => {
    switch (tur) {
      case 'Köpek': return '🐕';
      case 'Kedi': return '🐱';
      case 'Kuş': return '🦜';
      default: return '🐾';
    }
  };

  const getTurColor = (tur: string) => {
    switch (tur) {
      case 'Köpek': return 'bg-amber-500/20 text-amber-400';
      case 'Kedi': return 'bg-pink-500/20 text-pink-400';
      case 'Kuş': return 'bg-sky-500/20 text-sky-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const columns = [
    { key: 'hayvan', title: 'Hayvan' },
    { key: 'tur', title: 'Tür' },
    { key: 'sahip', title: 'Sahip' },
    { key: 'asilar', title: 'Aşılar' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(h => ({
    hayvan: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white text-xl">
          {getTurEmoji(h.tur)}
        </div>
        <div>
          <div className="font-medium text-white">{h.ad}</div>
          <div className="text-sm text-gray-500">{h.cins} • {h.yas} yaş</div>
        </div>
      </div>
    ),
    tur: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTurColor(h.tur)}`}>
        {h.tur}
      </span>
    ),
    sahip: (
      <div>
        <div className="text-white">{h.sakin}</div>
        <div className="text-sm text-gray-500">{h.birim} • {h.site}</div>
      </div>
    ),
    asilar: <span className="text-gray-400">{h.asilar}</span>,
    durum: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        h.durum === 'Aktif' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
      }`}>
        <CheckCircle className="w-3 h-3 mr-1" />
        {h.durum}
      </span>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedHayvan(h); setIsModalOpen(true); }}>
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
          <h1 className="text-2xl font-bold text-white">Evcil Hayvan Yönetimi</h1>
          <p className="text-gray-400 mt-1">Site evcil hayvanlarını takip edin</p>
        </div>
        <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Yeni Kayıt</Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-orange-500/20 to-amber-500/20 border-orange-500/30">
          <div className="text-3xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Hayvan</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="text-3xl font-bold text-amber-400">{stats.kopek}</div>
          <div className="text-sm text-gray-400">🐕 Köpek</div>
        </Card>
        <Card className="bg-gradient-to-br from-pink-600/20 to-rose-600/20 border-pink-500/30">
          <div className="text-3xl font-bold text-pink-400">{stats.kedi}</div>
          <div className="text-sm text-gray-400">🐱 Kedi</div>
        </Card>
        <Card className="bg-gradient-to-br from-sky-600/20 to-cyan-600/20 border-sky-500/30">
          <div className="text-3xl font-bold text-sky-400">{stats.kus}</div>
          <div className="text-sm text-gray-400">🦜 Kuş</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Hayvan adı veya sahip ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={turFilter} onChange={(e) => setTurFilter(e.target.value)} options={[{ value: '', label: 'Tüm Türler' }, ...turler.map(t => ({ value: t, label: t }))]} className="w-40" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Hayvan Detayı" size="md">
        {selectedHayvan && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white text-3xl">
                {getTurEmoji(selectedHayvan.tur)}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedHayvan.ad}</h3>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${getTurColor(selectedHayvan.tur)}`}>
                  {selectedHayvan.tur} • {selectedHayvan.cins}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Yaş</div><div className="font-medium text-white">{selectedHayvan.yas} yaş</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Aşılar</div><div className="font-medium text-white">{selectedHayvan.asilar}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Sahip</div><div className="font-medium text-white">{selectedHayvan.sakin}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Site</div><div className="font-medium text-white">{selectedHayvan.site}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-1">Özel Not</div>
              <div className="text-white">{selectedHayvan.ozelNot}</div>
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
