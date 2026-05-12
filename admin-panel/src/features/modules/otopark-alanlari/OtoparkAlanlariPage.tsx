import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Car, CircleParking, MapPinned, Activity, User, MapPin, Building, Shield, Clock, AlertCircle, CheckCircle, XCircle, Users, Key, Wrench } from 'lucide-react';

export default function OtoparkAlanlariPage() {
  const [search, setSearch] = useState('');
  const [siteFilter, setSiteFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAlan, setSelectedAlan] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi otopark alanı verileri
  const otoparkData = [
    { id: 1, kod: 'P-A12', site: 'Güneş Sitesi', tip: 'Kapalı', blok: 'A Blok', kat: '-1', durum: 'Dolu', sahip: 'Ali Veli', plaka: '34 ABC 12', telefon: '0532 123 4567', girisTarihi: '2025-05-10', abonelik: 'Aylık', ucret: '500 TL' },
    { id: 2, kod: 'P-B03', site: 'Güneş Sitesi', tip: 'Açık', blok: 'B Blok', kat: 'Zemin', durum: 'Boş', sahip: '—', plaka: '—', telefon: '—', girisTarihi: '—', abonelik: '—', ucret: '300 TL' },
    { id: 3, kod: 'P-D07', site: 'Deniz Sitesi', tip: 'Kapalı', blok: 'D Blok', kat: '-2', durum: 'Rezerve', sahip: 'Site Yönetimi', plaka: '—', telefon: '—', girisTarihi: '—', abonelik: '—', ucret: '600 TL' },
    { id: 4, kod: 'P-OR21', site: 'Orman Sitesi', tip: 'Zemin', blok: 'F Blok', kat: 'Açık Alan', durum: 'Dolu', sahip: 'Fatma Yılmaz', plaka: '06 XY 901', telefon: '0545 987 6543', girisTarihi: '2025-05-08', abonelik: 'Yıllık', ucret: '400 TL' },
    { id: 5, kod: 'P-YR05', site: 'Yıldız Residence', tip: 'Misafir', blok: 'Giriş', kat: '1', durum: 'Beklemede', sahip: 'Misafir', plaka: '34 TMP 44', telefon: '—', girisTarihi: '2025-05-12', abonelik: 'Günlük', ucret: '50 TL' },
    { id: 6, kod: 'P-A08', site: 'Güneş Sitesi', tip: 'Kapalı', blok: 'A Blok', kat: '-1', durum: 'Arıza', sahip: '—', plaka: '—', telefon: '—', girisTarihi: '—', abonelik: '—', ucret: '500 TL' },
    { id: 7, kod: 'P-C15', site: 'Deniz Sitesi', tip: 'Açık', blok: 'C Blok', kat: 'Zemin', durum: 'Dolu', sahip: 'Hasan Demir', plaka: '34 DEF 567', telefon: '0533 456 7890', girisTarihi: '2025-05-11', abonelik: 'Aylık', ucret: '350 TL' },
    { id: 8, kod: 'P-EL10', site: 'Yıldız Residence', tip: 'VIP', blok: 'E Blok', kat: 'VIP', durum: 'Dolu', sahip: 'Ayşe Kaya', plaka: '34 GHI 890', telefon: '0538 234 5678', girisTarihi: '2025-05-09', abonelik: 'Yıllık', ucret: '1000 TL' },
  ];

  // Filtreleme
  const filteredData = otoparkData.filter(alan => {
    const matchesSearch = alan.kod.toLowerCase().includes(search.toLowerCase()) ||
                         alan.plaka.toLowerCase().includes(search.toLowerCase()) ||
                         alan.sahip.toLowerCase().includes(search.toLowerCase());
    const matchesSite = !siteFilter || alan.site === siteFilter;
    const matchesDurum = !durumFilter || alan.durum === durumFilter;
    const matchesTip = !tipFilter || alan.tip === tipFilter;
    return matchesSearch && matchesSite && matchesDurum && matchesTip;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamAlan: otoparkData.length,
    dolu: otoparkData.filter(a => a.durum === 'Dolu').length,
    bos: otoparkData.filter(a => a.durum === 'Boş').length,
    rezerve: otoparkData.filter(a => a.durum === 'Rezerve').length,
    kapali: otoparkData.filter(a => a.tip === 'Kapalı').length,
    acik: otoparkData.filter(a => a.tip === 'Açık').length,
    ariza: otoparkData.filter(a => a.durum === 'Arıza').length,
    dolulukOrani: Math.round((otoparkData.filter(a => a.durum === 'Dolu').length / otoparkData.length) * 100),
  };

  const siteler = [...new Set(otoparkData.map(a => a.site))];
  const durumlar = [...new Set(otoparkData.map(a => a.durum))];
  const tipler = [...new Set(otoparkData.map(a => a.tip))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'kod', title: 'Kod' },
    { key: 'site', title: 'Site' },
    { key: 'tip', title: 'Tip' },
    { key: 'konum', title: 'Konum' },
    { key: 'sahip', title: 'Sahip' },
    { key: 'plaka', title: 'Plaka' },
    { key: 'abonelik', title: 'Abonelik' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(alan => ({
    ...alan,
    kod: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
          <MapPin className="w-4 h-4 text-blue-400" />
        </div>
        <code className="text-xs bg-gray-800 px-2 py-1 rounded text-blue-300">{alan.kod}</code>
      </div>
    ),
    site: (
      <div className="flex items-center gap-2">
        <Building className="w-4 h-4 text-purple-400" />
        <span className="text-white">{alan.site}</span>
      </div>
    ),
    tip: (
      <div className="flex items-center gap-2">
        {alan.tip === 'Kapalı' && <Shield className="w-4 h-4 text-blue-400" />}
        {alan.tip === 'Açık' && <Activity className="w-4 h-4 text-green-400" />}
        {alan.tip === 'Zemin' && <MapPinned className="w-4 h-4 text-amber-400" />}
        {alan.tip === 'Misafir' && <Users className="w-4 h-4 text-orange-400" />}
        {alan.tip === 'VIP' && <Key className="w-4 h-4 text-purple-400" />}
        <span className="text-white">{alan.tip}</span>
      </div>
    ),
    konum: (
      <div className="text-sm">
        <div className="font-medium text-white">{alan.blok}</div>
        <div className="text-xs text-gray-500">{alan.kat}</div>
      </div>
    ),
    sahip: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
          <User className="w-4 h-4 text-cyan-400" />
        </div>
        <div>
          <div className="font-medium text-white">{alan.sahip}</div>
          {alan.telefon !== '—' && <div className="text-xs text-gray-500">{alan.telefon}</div>}
        </div>
      </div>
    ),
    plaka: (
      <div className="flex items-center gap-2">
        <Car className="w-4 h-4 text-gray-400" />
        <code className="text-xs bg-gray-800 px-2 py-1 rounded text-gray-300">{alan.plaka}</code>
      </div>
    ),
    abonelik: (
      <div className="text-sm">
        <div className="font-medium text-white">{alan.abonelik}</div>
        {alan.ucret !== '—' && <div className="text-xs text-gray-500">{alan.ucret}</div>}
      </div>
    ),
    durum: (
      <Badge 
        variant={alan.durum === 'Dolu' ? 'error' : alan.durum === 'Boş' ? 'success' : alan.durum === 'Rezerve' ? 'warning' : alan.durum === 'Arıza' ? 'error' : 'info'}
        className={
          alan.durum === 'Dolu' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          alan.durum === 'Boş' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          alan.durum === 'Rezerve' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          alan.durum === 'Arıza' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
      >
        {alan.durum === 'Dolu' ? <XCircle className="w-3 h-3 mr-1" /> :
         alan.durum === 'Boş' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         alan.durum === 'Rezerve' ? <Clock className="w-3 h-3 mr-1" /> :
         alan.durum === 'Arıza' ? <Wrench className="w-3 h-3 mr-1" /> :
         <AlertCircle className="w-3 h-3 mr-1" />}
        {alan.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedAlan(alan); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        {alan.durum === 'Boş' && (
          <Button variant="ghost" size="sm" className="text-green-400">
            <Key className="w-4 h-4" />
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
            <Car className="w-6 h-6 text-blue-400" />
            Otopark Alanları
          </h1>
          <p className="text-gray-400 mt-1">Site otopark yönetimi ve doluluk takibi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Alan
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Car className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamAlan}</div>
              <div className="text-sm text-gray-400">Toplam Alan</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm park alanları</div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <CircleParking className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.dolu}</div>
              <div className="text-sm text-gray-400">Dolu</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">%{stats.dolulukOrani} doluluk</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <MapPinned className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.bos}</div>
              <div className="text-sm text-gray-400">Boş</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Müsait alanlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.kapali}</div>
              <div className="text-sm text-gray-400">Kapalı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Güvenli alanlar</div>
        </Card>
      </div>

      {/* Site Dağılımı ve Doluluk Oranı */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Site Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {siteler.map(site => {
              const siteAlanlari = otoparkData.filter(a => a.site === site);
              const siteDolu = siteAlanlari.filter(a => a.durum === 'Dolu').length;
              return (
                <div key={site} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Building className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm">{site}</div>
                      <div className="text-xs text-gray-500">{siteAlanlari.length} alan</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">{siteDolu}/{siteAlanlari.length} dolu</div>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" 
                        style={{ width: `${(siteDolu / siteAlanlari.length) * 100}%` }} 
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Alan Tipi Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Shield className="w-4 h-4" />Kapalı</span>
                <span className="text-blue-400">{stats.kapali} alan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.kapali / stats.toplamAlan) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Activity className="w-4 h-4" />Açık</span>
                <span className="text-green-400">{stats.acik} alan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.acik / stats.toplamAlan) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><MapPinned className="w-4 h-4" />Zemin</span>
                <span className="text-amber-400">{otoparkData.filter(a => a.tip === 'Zemin').length} alan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: `${(otoparkData.filter(a => a.tip === 'Zemin').length / stats.toplamAlan) * 100}%` }} />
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
              placeholder="Kod, plaka veya sahip ara..."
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
              label="Tip"
              value={tipFilter}
              onChange={(e) => setTipFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Tipler' },
                ...tipler.map(t => ({ value: t, label: t }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Otopark Alanı Detayı" size="md">
        {selectedAlan && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedAlan.kod}</h3>
                <p className="text-gray-400">{selectedAlan.site}</p>
              </div>
              <Badge 
                variant={selectedAlan.durum === 'Dolu' ? 'error' : selectedAlan.durum === 'Boş' ? 'success' : 'warning'}
                className="px-3 py-1"
              >
                {selectedAlan.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Alan Tipi</div>
                <div className="font-medium text-white mt-1">{selectedAlan.tip}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Konum</div>
                <div className="font-medium text-white mt-1">{selectedAlan.blok} • {selectedAlan.kat}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Sahip</div>
                <div className="font-medium text-white mt-1">{selectedAlan.sahip}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Plaka</div>
                <div className="font-medium text-white mt-1">{selectedAlan.plaka}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Telefon</div>
                <div className="font-medium text-white mt-1">{selectedAlan.telefon}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Abonelik</div>
                <div className="font-medium text-white mt-1">{selectedAlan.abonelik}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ücret Bilgisi</div>
              <div className="text-white">{selectedAlan.ucret}</div>
            </div>

            {selectedAlan.girisTarihi !== '—' && (
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Giriş Tarihi</div>
                <div className="text-white">{selectedAlan.girisTarihi}</div>
              </div>
            )}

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
