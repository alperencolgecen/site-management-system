import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Truck, BadgeCheck, Clock, AlertCircle, Calendar, Building, Phone, Mail, MapPin, Star, Package, Shield, Wrench, Zap, Droplets, Home, FileText, TrendingUp } from 'lucide-react';

export default function TedarikcilerPage() {
  const [search, setSearch] = useState('');
  const [kategoriFilter, setKategoriFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [sehirFilter, setSehirFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTedarikci, setSelectedTedarikci] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi tedarikçi verileri
  const tedarikciData = [
    { id: 1, unvan: 'Asansör A.Ş.', vergiNo: '6120448891', kategori: 'Bakım', iletisim: '0212 444 0101', email: 'info@asansor.com.tr', durum: 'Onaylı', sonSozlesme: '2025-12-31', sehir: 'İstanbul', adres: 'Büyükçekmece, İstanbul', puan: 4.5, sozlesmeSayisi: 3, toplamTutar: 285000, aciklama: 'Asansör bakım ve onarım hizmetleri' },
    { id: 2, unvan: 'Temizlik Pro Ltd.', vergiNo: '7341120093', kategori: 'Hizmet', iletisim: '0232 333 7766', email: 'bilgi@temizlikpro.com', durum: 'Onaylı', sonSozlesme: '2025-06-30', sehir: 'İzmir', adres: 'Karşıyaka, İzmir', puan: 4.8, sozlesmeSayisi: 2, toplamTutar: 120000, aciklama: 'Profesyonel temizlik ve hijyen hizmetleri' },
    { id: 3, unvan: 'Elektrik Tedarik', vergiNo: '8890134412', kategori: 'Enerji', iletisim: '0312 222 5544', email: 'musteri@elektriktedarik.com', durum: 'İnceleme', sonSozlesme: '—', sehir: 'Ankara', adres: 'Çankaya, Ankara', puan: 4.2, sozlesmeSayisi: 0, toplamTutar: 0, aciklama: 'Elektrik enerji tedarik ve danışmanlık' },
    { id: 4, unvan: 'Güvenlik A.Ş.', vergiNo: '3321098877', kategori: 'Güvenlik', iletisim: '0216 999 1122', email: 'iletisim@guvenlikas.com', durum: 'Askıya alındı', sonSozlesme: '2024-08-01', sehir: 'İstanbul', adres: 'Kadıköy, İstanbul', puan: 3.9, sozlesmeSayisi: 1, toplamTutar: 45000, aciklama: 'Özel güvenlik ve kamera sistemleri' },
    { id: 5, unvan: 'Su Arıtma Sistemleri', vergiNo: '4455678901', kategori: 'Teknik', iletisim: '0242 555 3344', email: 'info@suartirma.com', durum: 'Onaylı', sonSozlesme: '2026-03-31', sehir: 'Antalya', adres: 'Muratpaşa, Antalya', puan: 4.6, sozlesmeSayisi: 1, toplamTutar: 75000, aciklama: 'Su arıtma ve filtrasyon sistemleri' },
    { id: 6, unvan: 'Doğalgaz Servis', vergiNo: '5567890123', kategori: 'Enerji', iletisim: '0212 888 9988', email: 'servis@dogalgazservis.com', durum: 'Onaylı', sonSozlesme: '2025-09-30', sehir: 'İstanbul', adres: 'Beylikdüzü, İstanbul', puan: 4.4, sozlesmeSayisi: 2, toplamTutar: 180000, aciklama: 'Doğalgaz tesisat ve bakım hizmetleri' },
  ];

  // Filtreleme
  const filteredData = tedarikciData.filter(tedarikci => {
    const matchesSearch = tedarikci.unvan.toLowerCase().includes(search.toLowerCase()) ||
                         tedarikci.vergiNo.toLowerCase().includes(search.toLowerCase()) ||
                         tedarikci.adres.toLowerCase().includes(search.toLowerCase());
    const matchesKategori = !kategoriFilter || tedarikci.kategori === kategoriFilter;
    const matchesDurum = !durumFilter || tedarikci.durum === durumFilter;
    const matchesSehir = !sehirFilter || tedarikci.sehir === sehirFilter;
    return matchesSearch && matchesKategori && matchesDurum && matchesSehir;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamTedarikci: tedarikciData.length,
    onayli: tedarikciData.filter(t => t.durum === 'Onaylı').length,
    incelemede: tedarikciData.filter(t => t.durum === 'İnceleme').length,
    askida: tedarikciData.filter(t => t.durum === 'Askıya alındı').length,
    toplamSozlesme: tedarikciData.reduce((acc, t) => acc + t.sozlesmeSayisi, 0),
    toplamHacim: tedarikciData.reduce((acc, t) => acc + t.toplamTutar, 0),
    bakim: tedarikciData.filter(t => t.kategori === 'Bakım').length,
    hizmet: tedarikciData.filter(t => t.kategori === 'Hizmet').length,
    enerji: tedarikciData.filter(t => t.kategori === 'Enerji').length,
    guvenlik: tedarikciData.filter(t => t.kategori === 'Güvenlik').length,
    teknik: tedarikciData.filter(t => t.kategori === 'Teknik').length,
  };

  const kategoriler = [...new Set(tedarikciData.map(t => t.kategori))];
  const durumlar = [...new Set(tedarikciData.map(t => t.durum))];
  const sehirler = [...new Set(tedarikciData.map(t => t.sehir))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'unvan', title: 'Ünvan' },
    { key: 'vergiNo', title: 'Vergi No' },
    { key: 'kategori', title: 'Kategori' },
    { key: 'iletisim', title: 'İletişim' },
    { key: 'sehir', title: 'Şehir' },
    { key: 'sonSozlesme', title: 'Sözleşme' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(tedarikci => ({
    ...tedarikci,
    unvan: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
          <Truck className="w-4 h-4 text-amber-400" />
        </div>
        <div>
          <div className="font-medium text-white">{tedarikci.unvan}</div>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-400" />
            <span className="text-xs text-gray-500">{tedarikci.puan}</span>
          </div>
        </div>
      </div>
    ),
    vergiNo: (
      <code className="text-xs bg-gray-800 px-2 py-1 rounded text-blue-300">{tedarikci.vergiNo}</code>
    ),
    kategori: (
      <div className="flex items-center gap-2">
        {tedarikci.kategori === 'Bakım' && <Wrench className="w-4 h-4 text-gray-400" />}
        {tedarikci.kategori === 'Hizmet' && <Package className="w-4 h-4 text-blue-400" />}
        {tedarikci.kategori === 'Enerji' && <Zap className="w-4 h-4 text-yellow-400" />}
        {tedarikci.kategori === 'Güvenlik' && <Shield className="w-4 h-4 text-green-400" />}
        {tedarikci.kategori === 'Teknik' && <Droplets className="w-4 h-4 text-cyan-400" />}
        <span className="text-white">{tedarikci.kategori}</span>
      </div>
    ),
    iletisim: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
          <Phone className="w-4 h-4 text-blue-400" />
        </div>
        <div>
          <div className="text-white text-sm">{tedarikci.iletisim}</div>
          <div className="text-xs text-gray-500">{tedarikci.email}</div>
        </div>
      </div>
    ),
    sehir: (
      <div className="flex items-center gap-2">
        <MapPin className="w-4 h-4 text-purple-400" />
        <span className="text-white">{tedarikci.sehir}</span>
      </div>
    ),
    sonSozlesme: (
      <div className={`text-sm flex items-center gap-2 ${
        tedarikci.sonSozlesme === '—' ? 'text-gray-400' :
        new Date(tedarikci.sonSozlesme) < new Date() ? 'text-red-400' :
        new Date(tedarikci.sonSozlesme) < new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) ? 'text-amber-400' :
        'text-green-400'
      }`}>
        <Calendar className="w-4 h-4" />
        {tedarikci.sonSozlesme}
      </div>
    ),
    durum: (
      <Badge 
        variant={
          tedarikci.durum === 'Onaylı' ? 'success' :
          tedarikci.durum === 'İnceleme' ? 'warning' :
          'error'
        }
        className={
          tedarikci.durum === 'Onaylı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          tedarikci.durum === 'İnceleme' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-red-500/20 text-red-400 border-red-500/30'
        }
      >
        {tedarikci.durum === 'Onaylı' ? <BadgeCheck className="w-3 h-3 mr-1" /> :
         tedarikci.durum === 'İnceleme' ? <Clock className="w-3 h-3 mr-1" /> :
         <AlertCircle className="w-3 h-3 mr-1" />}
        {tedarikci.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedTedarikci(tedarikci); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <FileText className="w-4 h-4" />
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
            <Truck className="w-6 h-6 text-amber-400" />
            Tedarikçiler
          </h1>
          <p className="text-gray-400 mt-1">Tedarikçi yönetimi ve sözleşme takibi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Tedarikçi
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Truck className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.toplamTedarikci}</div>
              <div className="text-sm text-gray-400">Toplam Tedarikçi</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm kayıtlar</div>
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
          <div className="text-xs text-gray-500">Aktif tedarikçiler</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.toplamSozlesme}</div>
              <div className="text-sm text-gray-400">Sözleşme</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Toplam sözleşme</div>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-600/20 to-green-600/20 border-emerald-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-400">{(stats.toplamHacim / 1000).toFixed(0)}K ₺</div>
              <div className="text-sm text-gray-400">Hacim</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Toplam hacim</div>
        </Card>
      </div>

      {/* Kategori Dağılımı ve Şehir Bazında Dağılım */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Kategori Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Wrench className="w-4 h-4" />Bakım</span>
                <span className="text-gray-400">{stats.bakim} tedarikçi</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-gray-500 to-slate-500 rounded-full" style={{ width: `${(stats.bakim / stats.toplamTedarikci) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Package className="w-4 h-4" />Hizmet</span>
                <span className="text-blue-400">{stats.hizmet} tedarikçi</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.hizmet / stats.toplamTedarikci) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Zap className="w-4 h-4" />Enerji</span>
                <span className="text-yellow-400">{stats.enerji} tedarikçi</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full" style={{ width: `${(stats.enerji / stats.toplamTedarikci) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Shield className="w-4 h-4" />Güvenlik</span>
                <span className="text-green-400">{stats.guvenlik} tedarikçi</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.guvenlik / stats.toplamTedarikci) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Şehir Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {sehirler.map(sehir => {
              const sehirTedarikcileri = tedarikciData.filter(t => t.sehir === sehir);
              const sehirHacmi = sehirTedarikcileri.reduce((acc, t) => acc + t.toplamTutar, 0);
              return (
                <div key={sehir} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm">{sehir}</div>
                      <div className="text-xs text-gray-500">{sehirTedarikcileri.length} tedarikçi • {(sehirHacmi / 1000).toFixed(0)}K ₺</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">{sehirTedarikcileri.length}</div>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full" 
                        style={{ width: `${(sehirTedarikcileri.length / stats.toplamTedarikci) * 100}%` }} 
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Tablo ve Filtreler */}
      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Ünvan, vergi no veya adres ara..."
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
              label="Şehir"
              value={sehirFilter}
              onChange={(e) => setSehirFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Şehirler' },
                ...sehirler.map(s => ({ value: s, label: s }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Tedarikçi Detayı" size="md">
        {selectedTedarikci && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedTedarikci.unvan}</h3>
                <p className="text-gray-400">{selectedTedarikci.kategori} • {selectedTedarikci.sehir}</p>
              </div>
              <Badge 
                variant={
                  selectedTedarikci.durum === 'Onaylı' ? 'success' :
                  selectedTedarikci.durum === 'İnceleme' ? 'warning' :
                  'error'
                }
                className="px-3 py-1"
              >
                {selectedTedarikci.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Vergi No</div>
                <div className="font-medium text-white mt-1">{selectedTedarikci.vergiNo}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kategori</div>
                <div className="font-medium text-white mt-1">{selectedTedarikci.kategori}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Puan</div>
                <div className="font-medium text-white mt-1 flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400" />
                  {selectedTedarikci.puan}
                </div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Sözleşme Sayısı</div>
                <div className="font-medium text-white mt-1">{selectedTedarikci.sozlesmeSayisi} sözleşme</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Toplam Hacim</div>
                <div className="font-medium text-white mt-1">{selectedTedarikci.toplamTutar.toLocaleString('tr-TR')} ₺</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Sözleşme Bitişi</div>
                <div className="font-medium text-white mt-1">{selectedTedarikci.sonSozlesme}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">İletişim Bilgileri</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span className="text-white">{selectedTedarikci.iletisim}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-green-400" />
                  <span className="text-white">{selectedTedarikci.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span className="text-white">{selectedTedarikci.adres}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedTedarikci.aciklama}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Sözleşme</Button>
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
