import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Receipt, BadgeCheck, Hourglass, Coins, Calendar, Building, FileText, AlertCircle, TrendingUp, Zap, Wrench, Shield, Droplets, Car, Users, Home, Clock } from 'lucide-react';

export default function GiderlerPage() {
  const [search, setSearch] = useState('');
  const [kategoriFilter, setKategoriFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [butceFilter, setButceFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGider, setSelectedGider] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi gider verileri
  const giderData = [
    { id: 1, tarih: '2025-05-01', kategori: 'Elektrik', aciklama: 'Ana pano dönem faturası', tutar: 18420, tedarikci: 'Enerji A.Ş.', durum: 'Onaylandı', butceKalemi: 'Ortak Gider', faturaNo: 'EL-2025-001', vade: '30 Gün', odemeTarihi: '2025-05-15', onaylayan: 'Ahmet Yılmaz' },
    { id: 2, tarih: '2025-05-02', kategori: 'Bakım', aciklama: 'Havuz kimyasalları ve temizlik', tutar: 3200, tedarikci: 'PoolServis', durum: 'Bekliyor', butceKalemi: 'Teknik', faturaNo: 'BKM-2025-002', vade: '15 Gün', odemeTarihi: '-', onaylayan: '-' },
    { id: 3, tarih: '2025-05-03', kategori: 'Güvenlik', aciklama: 'Kamera bakım sözleşmesi', tutar: 9500, tedarikci: 'SecureCam', durum: 'Onaylandı', butceKalemi: 'Güvenlik', faturaNo: 'GUV-2025-003', vade: 'Peşin', odemeTarihi: '2025-05-03', onaylayan: 'Mehmet Kaya' },
    { id: 4, tarih: '2025-05-04', kategori: 'Temizlik', aciklama: 'Mayıs dış cephe cam temizliği', tutar: 28000, tedarikci: 'Temizlik Pro', durum: 'Bekliyor', butceKalemi: 'Ortak Gider', faturaNo: 'TMZ-2025-004', vade: '30 Gün', odemeTarihi: '-', onaylayan: '-' },
    { id: 5, tarih: '2025-05-05', kategori: 'Asansör', aciklama: 'Yıllık periyodik bakım kontrolü', tutar: 14400, tedarikci: 'LiftCare', durum: 'Onaylandı', butceKalemi: 'Teknik', faturaNo: 'ASN-2025-005', vade: '45 Gün', odemeTarihi: '2025-05-20', onaylayan: 'Ayşe Demir' },
    { id: 6, tarih: '2025-05-06', kategori: 'Su', aciklama: 'Su faturası - Mayıs dönemi', tutar: 8750, tedarikci: 'İSKİ', durum: 'İşlemde', butceKalemi: 'Ortak Gider', faturaNo: 'SU-2025-006', vade: '15 Gün', odemeTarihi: '-', onaylayan: '-' },
    { id: 7, tarih: '2025-05-07', kategori: 'Doğalgaz', aciklama: 'Doğalgaz faturası - Nisan dönemi', tutar: 12300, tedarikci: 'İGDAŞ', durum: 'Onaylandı', butceKalemi: 'Ortak Gider', faturaNo: 'DGZ-2025-007', vade: '30 Gün', odemeTarihi: '2025-05-25', onaylayan: 'Hasan Öztürk' },
    { id: 8, tarih: '2025-05-08', kategori: 'Personel', aciklama: 'Kapıcı maaşları - Mayıs', tutar: 35000, tedarikci: 'Site Yönetimi', durum: 'Onaylandı', butceKalemi: 'Personel', faturaNo: 'PRS-2025-008', vade: 'Peşin', odemeTarihi: '2025-05-08', onaylayan: 'Zeynep Şahin' },
  ];

  // Filtreleme
  const filteredData = giderData.filter(gider => {
    const matchesSearch = gider.kategori.toLowerCase().includes(search.toLowerCase()) ||
                         gider.tedarikci.toLowerCase().includes(search.toLowerCase()) ||
                         gider.aciklama.toLowerCase().includes(search.toLowerCase());
    const matchesKategori = !kategoriFilter || gider.kategori === kategoriFilter;
    const matchesDurum = !durumFilter || gider.durum === durumFilter;
    const matchesButce = !butceFilter || gider.butceKalemi === butceFilter;
    return matchesSearch && matchesKategori && matchesDurum && matchesButce;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamGider: giderData.length,
    onayli: giderData.filter(g => g.durum === 'Onaylandı').length,
    bekleyen: giderData.filter(g => g.durum === 'Bekliyor').length,
    islemde: giderData.filter(g => g.durum === 'İşlemde').length,
    toplamTutar: giderData.reduce((a, g) => a + g.tutar, 0),
    elektrik: giderData.filter(g => g.kategori === 'Elektrik').length,
    bakim: giderData.filter(g => g.kategori === 'Bakım').length,
    guvenlik: giderData.filter(g => g.kategori === 'Güvenlik').length,
    temizlik: giderData.filter(g => g.kategori === 'Temizlik').length,
    ortakGider: giderData.filter(g => g.butceKalemi === 'Ortak Gider').length,
    teknik: giderData.filter(g => g.butceKalemi === 'Teknik').length,
    personel: giderData.filter(g => g.butceKalemi === 'Personel').length,
  };

  const kategoriler = [...new Set(giderData.map(g => g.kategori))];
  const durumlar = [...new Set(giderData.map(g => g.durum))];
  const butceKalemleri = [...new Set(giderData.map(g => g.butceKalemi))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'kategori', title: 'Kategori' },
    { key: 'tedarikci', title: 'Tedarikçi' },
    { key: 'tutar', title: 'Tutar' },
    { key: 'butceKalemi', title: 'Bütçe' },
    { key: 'faturaNo', title: 'Fatura No' },
    { key: 'vade', title: 'Vade' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(gider => ({
    ...gider,
    tarih: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <span className="text-white">{gider.tarih}</span>
      </div>
    ),
    kategori: (
      <div className="flex items-center gap-2">
        {gider.kategori === 'Elektrik' && <Zap className="w-4 h-4 text-yellow-400" />}
        {gider.kategori === 'Su' && <Droplets className="w-4 h-4 text-blue-400" />}
        {gider.kategori === 'Doğalgaz' && <Home className="w-4 h-4 text-orange-400" />}
        {gider.kategori === 'Bakım' && <Wrench className="w-4 h-4 text-gray-400" />}
        {gider.kategori === 'Güvenlik' && <Shield className="w-4 h-4 text-green-400" />}
        {gider.kategori === 'Temizlik' && <Car className="w-4 h-4 text-cyan-400" />}
        {gider.kategori === 'Asansör' && <Building className="w-4 h-4 text-purple-400" />}
        {gider.kategori === 'Personel' && <Users className="w-4 h-4 text-amber-400" />}
        <span className="text-white">{gider.kategori}</span>
      </div>
    ),
    tedarikci: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center">
          <Building className="w-4 h-4 text-rose-400" />
        </div>
        <div>
          <div className="font-medium text-white">{gider.tedarikci}</div>
          <div className="text-xs text-gray-500 line-clamp-2 max-w-xs">{gider.aciklama}</div>
        </div>
      </div>
    ),
    tutar: (
      <div className="flex items-center gap-2">
        <Coins className="w-4 h-4 text-rose-400" />
        <span className="text-rose-300/95 font-semibold tabular-nums">{gider.tutar.toLocaleString('tr-TR')} ₺</span>
      </div>
    ),
    butceKalemi: (
      <Badge className={
        gider.butceKalemi === 'Ortak Gider' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
        gider.butceKalemi === 'Teknik' ? 'bg-gray-500/20 text-gray-400 border-gray-500/30' :
        'bg-amber-500/20 text-amber-400 border-amber-500/30'
      }>
        {gider.butceKalemi}
      </Badge>
    ),
    faturaNo: (
      <code className="text-xs bg-gray-800 px-2 py-1 rounded text-rose-300">{gider.faturaNo}</code>
    ),
    vade: (
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4 text-gray-400" />
        <span className="text-white text-sm">{gider.vade}</span>
      </div>
    ),
    durum: (
      <Badge 
        variant={gider.durum === 'Onaylandı' ? 'success' : gider.durum === 'Bekliyor' ? 'warning' : 'info'}
        className={
          gider.durum === 'Onaylandı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          gider.durum === 'Bekliyor' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
      >
        {gider.durum === 'Onaylandı' ? <BadgeCheck className="w-3 h-3 mr-1" /> :
         gider.durum === 'Bekliyor' ? <Hourglass className="w-3 h-3 mr-1" /> :
         <TrendingUp className="w-3 h-3 mr-1" />}
        {gider.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedGider(gider); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        {gider.durum === 'Onaylandı' && (
          <Button variant="ghost" size="sm" className="text-rose-400">
            <FileText className="w-4 h-4" />
          </Button>
        )}
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      {/* Başlık */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Receipt className="w-6 h-6 text-rose-400" />
            Giderler
          </h1>
          <p className="text-gray-400 mt-1">Gider yönetimi ve bütçe takibi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Gider
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-rose-600/20 to-pink-600/20 border-rose-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center">
              <Receipt className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-rose-400">{stats.toplamGider}</div>
              <div className="text-sm text-gray-400">Toplam Gider</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm işlemler</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <BadgeCheck className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.onayli}</div>
              <div className="text-sm text-gray-400">Onaylı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Ödeme yapıldı</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Hourglass className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.bekleyen}</div>
              <div className="text-sm text-gray-400">Bekleyen</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Onay bekliyor</div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-600/20 to-violet-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Coins className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">{(stats.toplamTutar / 1000).toFixed(1)}K ₺</div>
              <div className="text-sm text-gray-400">Toplam Tutar</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Hacim göstergesi</div>
        </Card>
      </div>

      {/* Kategori Dağılımı ve Bütçe Kullanımı */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Kategori Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Zap className="w-4 h-4" />Elektrik</span>
                <span className="text-yellow-400">{stats.elektrik} gider</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full" style={{ width: `${(stats.elektrik / stats.toplamGider) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Wrench className="w-4 h-4" />Bakım</span>
                <span className="text-gray-400">{stats.bakim} gider</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-gray-500 to-slate-500 rounded-full" style={{ width: `${(stats.bakim / stats.toplamGider) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Shield className="w-4 h-4" />Güvenlik</span>
                <span className="text-green-400">{stats.guvenlik} gider</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.guvenlik / stats.toplamGider) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Car className="w-4 h-4" />Temizlik</span>
                <span className="text-cyan-400">{stats.temizlik} gider</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: `${(stats.temizlik / stats.toplamGider) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Bütçe Kullanımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Users className="w-4 h-4" />Ortak Gider</span>
                <span className="text-blue-400">{stats.ortakGider} gider</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.ortakGider / stats.toplamGider) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Wrench className="w-4 h-4" />Teknik</span>
                <span className="text-gray-400">{stats.teknik} gider</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-gray-500 to-slate-500 rounded-full" style={{ width: `${(stats.teknik / stats.toplamGider) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Users className="w-4 h-4" />Personel</span>
                <span className="text-amber-400">{stats.personel} gider</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: `${(stats.personel / stats.toplamGider) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><AlertCircle className="w-4 h-4" />İşlemde</span>
                <span className="text-blue-400">{stats.islemde} gider</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" style={{ width: `${(stats.islemde / stats.toplamGider) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Tablo ve Filtreler */}
      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Kategori, tedarikçi veya açıklama ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Kategori"
              value={kategoriFilter}
              onChange={(e) => setKategoriFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Kategoriler' },
                ...kategoriler.map(k => ({ value: k, label: k }))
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
              label="Bütçe"
              value={butceFilter}
              onChange={(e) => setButceFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Bütçeler' },
                ...butceKalemleri.map(b => ({ value: b, label: b }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Gider Detayı" size="md">
        {selectedGider && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedGider.faturaNo}</h3>
                <p className="text-gray-400">{selectedGider.tedarikci}</p>
              </div>
              <Badge 
                variant={selectedGider.durum === 'Onaylandı' ? 'success' : selectedGider.durum === 'Bekliyor' ? 'warning' : 'info'}
                className="px-3 py-1"
              >
                {selectedGider.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kategori</div>
                <div className="font-medium text-white mt-1">{selectedGider.kategori}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Bütçe Kalemi</div>
                <div className="font-medium text-white mt-1">{selectedGider.butceKalemi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tutar</div>
                <div className="font-medium text-white mt-1">{selectedGider.tutar.toLocaleString('tr-TR')} ₺</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Vade</div>
                <div className="font-medium text-white mt-1">{selectedGider.vade}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Fatura Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedGider.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Ödeme Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedGider.odemeTarihi}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedGider.aciklama}</div>
            </div>

            {selectedGider.onaylayan !== '-' && (
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Onaylayan</div>
                <div className="text-white">{selectedGider.onaylayan}</div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              {selectedGider.durum === 'Onaylandı' && (
                <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Fatura</Button>
              )}
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
