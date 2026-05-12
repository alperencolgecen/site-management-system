import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Package, AlertTriangle, TrendingUp, Warehouse, BarChart3, DollarSign, Box, ArrowUp, ArrowDown, Minus, Activity, ShoppingCart, FileText } from 'lucide-react';

export default function StoklarPage() {
  const [search, setSearch] = useState('');
  const [depoFilter, setDepoFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStok, setSelectedStok] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const stokData = [
    { id: 1, malzeme: 'Asansör halat yağı', sku: 'YK-AS-01', depo: 'DEP-A1', miktar: 24, birim: 'L', kritikSeviye: 10, durum: 'Normal', sonGiris: '2025-05-10', sonCikis: '2025-05-08', tedarikci: 'Yağsan A.Ş.', kategori: 'Yağlar', birimFiyat: 450, toplamDeger: 10800, minSiparis: 50, aciklama: 'Asansör halatları için özel formülli yağ' },
    { id: 2, malzeme: 'Havuz klor', sku: 'KM-HV-02', depo: 'DEP-DZ1', miktar: 8, birim: 'kg', kritikSeviye: 15, durum: 'Kritik', sonGiris: '2025-05-05', sonCikis: '2025-05-11', tedarikci: 'Kimyasan Ltd.', kategori: 'Kimyasallar', birimFiyat: 120, toplamDeger: 960, minSiparis: 25, aciklama: 'Havuz su dezenfeksiyon için klor tablet' },
    { id: 3, malzeme: 'Ampul LED T8', sku: 'LED-T8', depo: 'DEP-A1', miktar: 120, birim: 'adet', kritikSeviye: 40, durum: 'Normal', sonGiris: '2025-05-09', sonCikis: '2025-05-07', tedarikci: 'Aydınlatıcı A.Ş.', kategori: 'Elektrik', birimFiyat: 85, toplamDeger: 10200, minSiparis: 100, aciklama: 'T8 LED ampul 18W 4000K' },
    { id: 4, malzeme: 'Yangın dolabı mühür', sku: 'YDM-01', depo: 'DEP-OR1', miktar: 5, birim: 'adet', kritikSeviye: 8, durum: 'Kritik', sonGiris: '2025-05-01', sonCikis: '2025-05-10', tedarikci: 'Güvenlik Malzemeleri', kategori: 'Güvenlik', birimFiyat: 250, toplamDeger: 1250, minSiparis: 20, aciklama: 'Yangın dolabı plastik mühür' },
    { id: 5, malzeme: 'Havuz filtre kartuşu', sku: 'FLT-HV-01', depo: 'DEP-DZ1', miktar: 15, birim: 'adet', kritikSeviye: 6, durum: 'Normal', sonGiris: '2025-05-08', sonCikis: '2025-05-09', tedarikci: 'Filtre San', kategori: 'Filtreler', birimFiyat: 680, toplamDeger: 10200, minSiparis: 10, aciklama: 'Havuz filtre sistemleri için kartuş' },
    { id: 6, malzeme: 'Kamera lens temizleyici', sku: 'KML-01', depo: 'DEP-A1', miktar: 45, birim: 'adet', kritikSeviye: 20, durum: 'Normal', sonGiris: '2025-05-11', sonCikis: '2025-05-06', tedarikci: 'Kamera Malzemeleri', kategori: 'Temizlik', birimFiyat: 35, toplamDeger: 1575, minSiparis: 30, aciklama: 'Kamera lens temizleme spreyi' },
    { id: 7, malzeme: 'Jeneratör akü', sku: 'AKU-JN-01', depo: 'DEP-OR1', miktar: 3, birim: 'adet', kritikSeviye: 4, durum: 'Kritik', sonGiris: '2025-04-28', sonCikis: '2025-05-05', tedarikci: 'Akü San', kategori: 'Enerji', birimFiyat: 2800, toplamDeger: 8400, minSiparis: 5, aciklama: 'Jeneratör için 12V 200Ah akü' },
    { id: 8, malzeme: 'Yangın söndürücü CO2', sku: 'YSG-CO2-01', depo: 'DEP-OR1', miktar: 12, birim: 'adet', kritikSeviye: 8, durum: 'Normal', sonGiris: '2025-05-10', sonCikis: '2025-05-04', tedarikci: 'Güvenlik Malzemeleri', kategori: 'Güvenlik', birimFiyat: 450, toplamDeger: 5400, minSiparis: 10, aciklama: '2kg CO2 yangın söndürücü' },
  ];

  const filteredData = stokData.filter(stok => {
    const matchesSearch = stok.malzeme.toLowerCase().includes(search.toLowerCase()) ||
                         stok.sku.toLowerCase().includes(search.toLowerCase());
    const matchesDepo = !depoFilter || stok.depo === depoFilter;
    const matchesDurum = !durumFilter || stok.durum === durumFilter;
    return matchesSearch && matchesDepo && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamKalem: stokData.length,
    kritik: stokData.filter(s => s.durum === 'Kritik').length,
    normal: stokData.filter(s => s.durum === 'Normal').length,
    depoSayisi: [...new Set(stokData.map(s => s.depo))].length,
    toplamDeger: stokData.reduce((acc, s) => acc + s.toplamDeger, 0),
    toplamMiktar: stokData.reduce((acc, s) => acc + s.miktar, 0),
    ortalamaDeger: Math.round(stokData.reduce((acc, s) => acc + s.toplamDeger, 0) / stokData.length),
    kategoriSayisi: [...new Set(stokData.map(s => s.kategori))].length,
  };

  const depolar = [...new Set(stokData.map(s => s.depo))];
  const durumlar = [...new Set(stokData.map(s => s.durum))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'malzeme', title: 'Malzeme' },
    { key: 'sku', title: 'SKU' },
    { key: 'depo', title: 'Depo' },
    { key: 'miktar', title: 'Miktar' },
    { key: 'kritik', title: 'Kritik Eşik' },
    { key: 'deger', title: 'Değer' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(stok => ({
    ...stok,
    malzeme: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{stok.malzeme}</div>
        <div className="text-xs text-gray-500 mt-1">{stok.aciklama}</div>
      </div>
    ),
    sku: (
      <div className="flex items-center gap-2">
        <Box className="w-4 h-4 text-gray-400" />
        <span className="font-mono text-sm text-blue-400">{stok.sku}</span>
      </div>
    ),
    depo: (
      <div className="flex items-center gap-2">
        <Warehouse className="w-4 h-4 text-gray-400" />
        <span className="text-white">{stok.depo}</span>
      </div>
    ),
    miktar: (
      <div className="flex items-center gap-2">
        <Package className="w-4 h-4 text-gray-400" />
        <span className={`font-medium ${
          stok.miktar <= stok.kritikSeviye ? 'text-red-400' : 'text-white'
        }`}>
          {stok.miktar} {stok.birim}
        </span>
      </div>
    ),
    kritik: (
      <div className="flex items-center gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-400" />
        <span className="text-amber-400">{stok.kritikSeviye} {stok.birim}</span>
      </div>
    ),
    deger: (
      <div className="flex items-center gap-2">
        <DollarSign className="w-4 h-4 text-green-400" />
        <span className="text-green-400 font-medium">{stok.toplamDeger.toLocaleString('tr-TR')} ₺</span>
      </div>
    ),
    durum: (
      <Badge 
        variant={stok.durum === 'Kritik' ? 'error' : 'success'}
        className={
          stok.durum === 'Kritik' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          'bg-green-500/20 text-green-400 border-green-500/30'
        }
      >
        {stok.durum === 'Kritik' ? <AlertTriangle className="w-3 h-3 mr-1" /> :
         <Activity className="w-3 h-3 mr-1" />}
        {stok.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedStok(stok); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-green-400">
          <ShoppingCart className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Package className="w-6 h-6 text-blue-400" />
            Stoklar
          </h1>
          <p className="text-gray-400 mt-1">Depo bazlı malzeme seviyeleri ve değer takibi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Stok Hareketi
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamKalem}</div>
              <div className="text-sm text-gray-400">Toplam Kalem</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm malzemeler</div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.kritik}</div>
              <div className="text-sm text-gray-400">Kritik Seviye</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Acil sipariş gerekli</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Warehouse className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.depoSayisi}</div>
              <div className="text-sm text-gray-400">Depo Sayısı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Aktif depolar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{(stats.toplamDeger / 1000).toFixed(1)}K</div>
              <div className="text-sm text-gray-400">Toplam Değer</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Stok değeri</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Depo Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {depolar.map(depo => {
              const depoStoklar = stokData.filter(s => s.depo === depo);
              const depoDeger = depoStoklar.reduce((acc, s) => acc + s.toplamDeger, 0);
              const depoMiktar = depoStoklar.reduce((acc, s) => acc + s.miktar, 0);
              
              return (
                <div key={depo}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400 flex items-center gap-2"><Warehouse className="w-4 h-4" />{depo}</span>
                    <span className="text-blue-400">{depoStoklar.length} kalem</span>
                  </div>
                  <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(depoStoklar.length / stats.toplamKalem) * 100}%` }} />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>{depoMiktar} birim</span>
                    <span>{(depoDeger / 1000).toFixed(1)}K ₺</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Değer ve Miktar Analizi" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Toplam Stok Değeri</div>
              <div className="text-2xl font-bold text-amber-400">{stats.toplamDeger.toLocaleString('tr-TR')} ₺</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama Kalem Değeri</div>
              <div className="text-xl font-bold text-blue-400">{stats.ortalamaDeger.toLocaleString('tr-TR')} ₺</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Toplam Miktar</div>
              <div className="text-xl font-bold text-green-400">{stats.toplamMiktar} birim</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Kategori Sayısı</div>
              <div className="text-xl font-bold text-purple-400">{stats.kategoriSayisi} kategori</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Malzeme veya SKU ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Depo"
              value={depoFilter}
              onChange={(e) => setDepoFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Depolar' },
                ...depolar.map(d => ({ value: d, label: d }))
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Stok Detayı" size="md">
        {selectedStok && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedStok.malzeme}</h3>
                <p className="text-gray-400">SKU: {selectedStok.sku}</p>
              </div>
              <Badge 
                variant={selectedStok.durum === 'Kritik' ? 'error' : 'success'}
                className="px-3 py-1"
              >
                {selectedStok.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Mevcut Miktar</div>
                <div className="font-medium text-white mt-1">{selectedStok.miktar} {selectedStok.birim}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kritik Seviye</div>
                <div className="font-medium text-white mt-1">{selectedStok.kritikSeviye} {selectedStok.birim}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Depo</div>
                <div className="font-medium text-white mt-1">{selectedStok.depo}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kategori</div>
                <div className="font-medium text-white mt-1">{selectedStok.kategori}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Birim Fiyat</div>
                <div className="font-medium text-white mt-1">{selectedStok.birimFiyat.toLocaleString('tr-TR')} ₺</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Toplam Değer</div>
                <div className="font-medium text-white mt-1">{selectedStok.toplamDeger.toLocaleString('tr-TR')} ₺</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Son Giriş</div>
                <div className="font-medium text-white mt-1">{selectedStok.sonGiris}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Son Çıkış</div>
                <div className="font-medium text-white mt-1">{selectedStok.sonCikis}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tedarikçi</div>
                <div className="font-medium text-white mt-1">{selectedStok.tedarikci}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Min. Sipariş</div>
                <div className="font-medium text-white mt-1">{selectedStok.minSiparis} {selectedStok.birim}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedStok.aciklama}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="primary" leftIcon={<ShoppingCart className="w-4 h-4" />}>Sipariş Et</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
