import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Warehouse, Layers, Gauge, Ruler, User, Building, Activity, AlertTriangle, CheckCircle, XCircle, Package, Thermometer, Shield, Wrench, TrendingUp } from 'lucide-react';

export default function DepolarPage() {
  const [search, setSearch] = useState('');
  const [siteFilter, setSiteFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [turFilter, setTurFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDepo, setSelectedDepo] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi depo verileri
  const depoData = [
    { id: 1, kod: 'DEP-A1', site: 'Güneş Sitesi', tur: 'Kapalı', alanM2: 120, doluluk: 78, durum: 'Aktif', sorumlu: 'Ahmet Yılmaz', telefon: '0532 123 4567', sıcaklık: '18°C', nem: '%45', sonKontrol: '2025-05-10', aciklama: 'Genel depolama alanı', kapasite: 150, urunSayisi: 234 },
    { id: 2, kod: 'DEP-B2', site: 'Güneş Sitesi', tur: 'Açık', alanM2: 45, doluluk: 45, durum: 'Aktif', sorumlu: 'Mehmet Kaya', telefon: '0545 987 6543', sıcaklık: '25°C', nem: '%60', sonKontrol: '2025-05-09', aciklama: 'Bahçe ekipmanları', kapasite: 80, urunSayisi: 36 },
    { id: 3, kod: 'DEP-DZ1', site: 'Deniz Sitesi', tur: 'Soğuk Hava', alanM2: 35, doluluk: 92, durum: 'Bakımda', sorumlu: 'Ayşe Demir', telefon: '0533 456 7890', sıcaklık: '4°C', nem: '%35', sonKontrol: '2025-05-08', aciklama: 'Gıda depolama', kapasite: 100, urunSayisi: 92 },
    { id: 4, kod: 'DEP-OR1', site: 'Orman Sitesi', tur: 'Kapalı', alanM2: 200, doluluk: 61, durum: 'Aktif', sorumlu: 'Hasan Öztürk', telefon: '0538 234 5678', sıcaklık: '20°C', nem: '%50', sonKontrol: '2025-05-11', aciklama: 'Büyük eşya deposu', kapasite: 300, urunSayisi: 183 },
    { id: 5, kod: 'DEP-YR-SP', site: 'Yıldız Residence', tur: 'Teknik', alanM2: 28, doluluk: 33, durum: 'Pasif', sorumlu: 'Zeynep Şahin', telefon: '0537 890 1234', sıcaklık: '22°C', nem: '%40', sonKontrol: '2025-05-05', aciklama: 'Teknik malzemeler', kapasite: 50, urunSayisi: 16 },
    { id: 6, kod: 'DEP-GZ-TEK', site: 'Güneş Sitesi', tur: 'Tehlikeli', alanM2: 15, doluluk: 25, durum: 'Aktif', sorumlu: 'Ali Veli', telefon: '0531 345 6789', sıcaklık: '15°C', nem: '%30', sonKontrol: '2025-05-12', aciklama: 'Kimyasallar', kapasite: 40, urunSayisi: 10 },
  ];

  // Filtreleme
  const filteredData = depoData.filter(depo => {
    const matchesSearch = depo.kod.toLowerCase().includes(search.toLowerCase()) ||
                         depo.sorumlu.toLowerCase().includes(search.toLowerCase()) ||
                         depo.aciklama.toLowerCase().includes(search.toLowerCase());
    const matchesSite = !siteFilter || depo.site === siteFilter;
    const matchesDurum = !durumFilter || depo.durum === durumFilter;
    const matchesTur = !turFilter || depo.tur === turFilter;
    return matchesSearch && matchesSite && matchesDurum && matchesTur;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamDepo: depoData.length,
    aktif: depoData.filter(d => d.durum === 'Aktif').length,
    bakimda: depoData.filter(d => d.durum === 'Bakımda').length,
    pasif: depoData.filter(d => d.durum === 'Pasif').length,
    toplamAlan: depoData.reduce((a, d) => a + d.alanM2, 0),
    ortalamaDoluluk: Math.round(depoData.reduce((a, d) => a + d.doluluk, 0) / depoData.length),
    toplamKapasite: depoData.reduce((a, d) => a + d.kapasite, 0),
    toplamUrun: depoData.reduce((a, d) => a + d.urunSayisi, 0),
  };

  const siteler = [...new Set(depoData.map(d => d.site))];
  const durumlar = [...new Set(depoData.map(d => d.durum))];
  const turler = [...new Set(depoData.map(d => d.tur))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'kod', title: 'Kod' },
    { key: 'site', title: 'Site' },
    { key: 'tur', title: 'Tür' },
    { key: 'alanM2', title: 'Alan (m²)' },
    { key: 'doluluk', title: 'Doluluk' },
    { key: 'sorumlu', title: 'Sorumlu' },
    { key: 'kapasite', title: 'Kapasite' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(depo => ({
    ...depo,
    kod: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
          <Warehouse className="w-4 h-4 text-cyan-400" />
        </div>
        <code className="text-xs bg-gray-800 px-2 py-1 rounded text-cyan-300">{depo.kod}</code>
      </div>
    ),
    site: (
      <div className="flex items-center gap-2">
        <Building className="w-4 h-4 text-purple-400" />
        <span className="text-white">{depo.site}</span>
      </div>
    ),
    tur: (
      <div className="flex items-center gap-2">
        {depo.tur === 'Kapalı' && <Shield className="w-4 h-4 text-blue-400" />}
        {depo.tur === 'Açık' && <Activity className="w-4 h-4 text-green-400" />}
        {depo.tur === 'Soğuk Hava' && <Thermometer className="w-4 h-4 text-cyan-400" />}
        {depo.tur === 'Teknik' && <Wrench className="w-4 h-4 text-gray-400" />}
        {depo.tur === 'Tehlikeli' && <AlertTriangle className="w-4 h-4 text-red-400" />}
        <span className="text-white">{depo.tur}</span>
      </div>
    ),
    alanM2: (
      <div className="flex items-center gap-2">
        <Ruler className="w-4 h-4 text-amber-400" />
        <span className="font-medium text-white">{depo.alanM2} m²</span>
      </div>
    ),
    doluluk: (
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 rounded-full bg-gray-700 overflow-hidden max-w-[5rem]">
            <div 
              className={`h-full rounded-full ${
                depo.doluluk > 80 ? 'bg-red-500' : 
                depo.doluluk > 60 ? 'bg-amber-500' : 
                'bg-green-500'
              }`} 
              style={{ width: `${depo.doluluk}%` }} 
            />
          </div>
          <span className="text-sm font-medium text-white">{depo.doluluk}%</span>
        </div>
        <div className="text-xs text-gray-500">{depo.urunSayisi} / {depo.kapasite} ürün</div>
      </div>
    ),
    sorumlu: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
          <User className="w-4 h-4 text-blue-400" />
        </div>
        <div>
          <div className="font-medium text-white">{depo.sorumlu}</div>
          <div className="text-xs text-gray-500">{depo.telefon}</div>
        </div>
      </div>
    ),
    kapasite: (
      <div className="flex items-center gap-2">
        <Package className="w-4 h-4 text-purple-400" />
        <span className="text-white">{depo.kapasite}</span>
      </div>
    ),
    durum: (
      <Badge 
        variant={depo.durum === 'Aktif' ? 'success' : depo.durum === 'Bakımda' ? 'warning' : 'info'}
        className={
          depo.durum === 'Aktif' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          depo.durum === 'Bakımda' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-gray-500/20 text-gray-400 border-gray-500/30'
        }
      >
        {depo.durum === 'Aktif' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         depo.durum === 'Bakımda' ? <Wrench className="w-3 h-3 mr-1" /> :
         <XCircle className="w-3 h-3 mr-1" />}
        {depo.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedDepo(depo); setIsModalOpen(true); }}>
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
      {/* Başlık */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Warehouse className="w-6 h-6 text-cyan-400" />
            Depolar
          </h1>
          <p className="text-gray-400 mt-1">Depo yönetimi ve envanter takibi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Depo
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 border-cyan-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
              <Warehouse className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">{stats.toplamDepo}</div>
              <div className="text-sm text-gray-400">Toplam Depo</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm depolar</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.aktif}</div>
              <div className="text-sm text-gray-400">Aktif</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İşletimde</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Gauge className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.ortalamaDoluluk}%</div>
              <div className="text-sm text-gray-400">Ort. Doluluk</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm depolar</div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-600/20 to-violet-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Ruler className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">{stats.toplamAlan}</div>
              <div className="text-sm text-gray-400">Toplam Alan</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">m²</div>
        </Card>
      </div>

      {/* Site Dağılımı ve Kapasite Kullanımı */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Site Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {siteler.map(site => {
              const siteDepolari = depoData.filter(d => d.site === site);
              const siteAlan = siteDepolari.reduce((a, d) => a + d.alanM2, 0);
              const siteDolu = siteDepolari.reduce((a, d) => a + d.doluluk, 0) / siteDepolari.length;
              return (
                <div key={site} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <Building className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm">{site}</div>
                      <div className="text-xs text-gray-500">{siteDepolari.length} depo • {siteAlan} m²</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">{Math.round(siteDolu)}% dolu</div>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" 
                        style={{ width: `${siteDolu}%` }} 
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Kapasite Kullanımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Toplam Kapasite</span>
                <span className="text-cyan-400">{stats.toplamKapasite} ürün</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: `${(stats.toplamUrun / stats.toplamKapasite) * 100}%` }} />
              </div>
              <div className="text-xs text-gray-500">{stats.toplamUrun} / {stats.toplamKapasite} kullanılıyor</div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Yüksek Riskli Depolar</span>
                <span className="text-red-400">{depoData.filter(d => d.doluluk > 80).length} depo</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-500 to-rose-500 rounded-full" style={{ width: `${(depoData.filter(d => d.doluluk > 80).length / depoData.length) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Bakımda Olanlar</span>
                <span className="text-amber-400">{stats.bakimda} depo</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: `${(stats.bakimda / stats.toplamDepo) * 100}%` }} />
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
              placeholder="Kod, sorumlu veya açıklama ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Site"
              value={siteFilter}
              onChange={(e) => setSiteFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Siteler' },
                ...siteler.map(s => ({ value: s, label: s }))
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
              label="Tür"
              value={turFilter}
              onChange={(e) => setTurFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Tipler' },
                ...turler.map(t => ({ value: t, label: t }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Depo Detayı" size="md">
        {selectedDepo && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedDepo.kod}</h3>
                <p className="text-gray-400">{selectedDepo.site}</p>
              </div>
              <Badge 
                variant={selectedDepo.durum === 'Aktif' ? 'success' : selectedDepo.durum === 'Bakımda' ? 'warning' : 'info'}
                className="px-3 py-1"
              >
                {selectedDepo.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Depo Türü</div>
                <div className="font-medium text-white mt-1">{selectedDepo.tur}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Alan</div>
                <div className="font-medium text-white mt-1">{selectedDepo.alanM2} m²</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kapasite</div>
                <div className="font-medium text-white mt-1">{selectedDepo.kapasite} ürün</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Mevcut Ürün</div>
                <div className="font-medium text-white mt-1">{selectedDepo.urunSayisi} ürün</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Sıcaklık</div>
                <div className="font-medium text-white mt-1">{selectedDepo.sıcaklık}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Nem Oranı</div>
                <div className="font-medium text-white mt-1">{selectedDepo.nem}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedDepo.aciklama}</div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Sorumlu</div>
              <div className="text-white">{selectedDepo.sorumlu} • {selectedDepo.telefon}</div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Son Kontrol</div>
              <div className="text-white">{selectedDepo.sonKontrol}</div>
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
