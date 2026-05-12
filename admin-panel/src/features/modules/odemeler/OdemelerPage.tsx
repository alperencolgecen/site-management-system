import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Wallet, CheckCircle, Clock, Landmark, User, Home, CreditCard, Building, Calendar, TrendingUp, AlertCircle, FileText, Receipt } from 'lucide-react';

export default function OdemePage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [kanalFilter, setKanalFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOdeme, setSelectedOdeme] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi ödeme verileri
  const odemeData = [
    { id: 1, tarih: '2025-05-01', sakin: 'Ali Veli', birim: 'A-101', tutar: 5200, kanal: 'Kredi Kartı', tip: 'Aidat', durum: 'Onaylandı', referans: 'PMT-240501-001', banka: 'Garanti', sonOdeme: '2025-05-05', aciklama: 'Mayıs ayı aidat ödemesi', fatura: 'FAT-001', vade: 'Peşin' },
    { id: 2, tarih: '2025-05-02', sakin: 'Fatma Yılmaz', birim: 'B-205', tutar: 4800, kanal: 'EFT', tip: 'Aidat', durum: 'Onaylandı', referans: 'PMT-240502-014', banka: 'Akbank', sonOdeme: '2025-05-05', aciklama: 'Mayıs ayı aidat ödemesi', fatura: 'FAT-002', vade: 'Peşin' },
    { id: 3, tarih: '2025-05-03', sakin: 'Hasan Demir', birim: 'C-312', tutar: 890, kanal: 'Nakit', tip: 'Fatura', durum: 'Bekliyor', referans: 'PMT-240503-022', banka: '—', sonOdeme: '2025-05-10', aciklama: 'Su faturası', fatura: 'FAT-003', vade: '30 Gün' },
    { id: 4, tarih: '2025-05-04', sakin: 'Ayşe Kaya', birim: 'D-408', tutar: 12000, kanal: 'Havale', tip: 'Kapora', durum: 'Onaylandı', referans: 'PMT-240504-008', banka: 'İş Bankası', sonOdeme: '2025-05-15', aciklama: 'D-408 kapora ödemesi', fatura: 'FAT-004', vade: 'Peşin' },
    { id: 5, tarih: '2025-05-05', sakin: 'Mehmet Öz', birim: 'E-115', tutar: 350, kanal: 'Sanal POS', tip: 'Demirbaş', durum: 'İptal', referans: 'PMT-240505-003', banka: 'Yapı Kredi', sonOdeme: '2025-05-08', aciklama: 'Anahtar ücreti', fatura: 'FAT-005', vade: 'Peşin' },
    { id: 6, tarih: '2025-05-06', sakin: 'Zeynep Şahin', birim: 'A-220', tutar: 2100, kanal: 'EFT', tip: 'Aidat', durum: 'Bekliyor', referans: 'PMT-240506-019', banka: 'QNB Finans', sonOdeme: '2025-05-05', aciklama: 'Nisan ayı aidat borcu', fatura: 'FAT-006', vade: 'Gecikmeli' },
    { id: 7, tarih: '2025-05-07', sakin: 'Kemal Çelik', birim: 'B-301', tutar: 7500, kanal: 'Kredi Kartı', tip: 'Aidat', durum: 'Onaylandı', referans: 'PMT-240507-025', banka: 'DenizBank', sonOdeme: '2025-05-05', aciklama: 'Mayıs ayı aidat ödemesi', fatura: 'FAT-007', vade: 'Peşin' },
    { id: 8, tarih: '2025-05-08', sakin: 'Selin Ak', birim: 'C-105', tutar: 1500, kanal: 'Havale', tip: 'Fatura', durum: 'İşlemde', referans: 'PMT-240508-011', banka: 'VakıfBank', sonOdeme: '2025-05-12', aciklama: 'Doğalgaz faturası', fatura: 'FAT-008', vade: '15 Gün' },
  ];

  // Filtreleme
  const filteredData = odemeData.filter(odeme => {
    const matchesSearch = odeme.sakin.toLowerCase().includes(search.toLowerCase()) ||
                         odeme.referans.toLowerCase().includes(search.toLowerCase()) ||
                         odeme.birim.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || odeme.durum === durumFilter;
    const matchesTip = !tipFilter || odeme.tip === tipFilter;
    const matchesKanal = !kanalFilter || odeme.kanal === kanalFilter;
    return matchesSearch && matchesDurum && matchesTip && matchesKanal;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamOdeme: odemeData.length,
    onayli: odemeData.filter(o => o.durum === 'Onaylandı').length,
    bekleyen: odemeData.filter(o => o.durum === 'Bekliyor').length,
    iptal: odemeData.filter(o => o.durum === 'İptal').length,
    islemde: odemeData.filter(o => o.durum === 'İşlemde').length,
    toplamTutar: odemeData.reduce((a, o) => a + o.tutar, 0),
    aidat: odemeData.filter(o => o.tip === 'Aidat').length,
    fatura: odemeData.filter(o => o.tip === 'Fatura').length,
    kapora: odemeData.filter(o => o.tip === 'Kapora').length,
    demirbas: odemeData.filter(o => o.tip === 'Demirbaş').length,
  };

  const durumlar = [...new Set(odemeData.map(o => o.durum))];
  const tipler = [...new Set(odemeData.map(o => o.tip))];
  const kanallar = [...new Set(odemeData.map(o => o.kanal))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'sakin', title: 'Sakin / Birim' },
    { key: 'tutar', title: 'Tutar' },
    { key: 'kanal', title: 'Kanal' },
    { key: 'tip', title: 'Tip' },
    { key: 'referans', title: 'Referans' },
    { key: 'sonOdeme', title: 'Son Ödeme' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(odeme => ({
    ...odeme,
    tarih: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <span className="text-white">{odeme.tarih}</span>
      </div>
    ),
    sakin: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
          <User className="w-4 h-4 text-blue-400" />
        </div>
        <div>
          <div className="font-medium text-white">{odeme.sakin}</div>
          <div className="text-xs text-gray-500">{odeme.birim}</div>
        </div>
      </div>
    ),
    tutar: (
      <div className="flex items-center gap-2">
        <Receipt className="w-4 h-4 text-emerald-400" />
        <span className="font-semibold text-emerald-400/95 tabular-nums">{odeme.tutar.toLocaleString('tr-TR')} ₺</span>
      </div>
    ),
    kanal: (
      <div className="flex items-center gap-2">
        {odeme.kanal === 'Kredi Kartı' && <CreditCard className="w-4 h-4 text-blue-400" />}
        {odeme.kanal === 'EFT' && <Landmark className="w-4 h-4 text-green-400" />}
        {odeme.kanal === 'Nakit' && <Wallet className="w-4 h-4 text-amber-400" />}
        {odeme.kanal === 'Havale' && <TrendingUp className="w-4 h-4 text-purple-400" />}
        {odeme.kanal === 'Sanal POS' && <CreditCard className="w-4 h-4 text-cyan-400" />}
        <span className="text-white">{odeme.kanal}</span>
      </div>
    ),
    tip: (
      <div className="flex items-center gap-2">
        {odeme.tip === 'Aidat' && <Home className="w-4 h-4 text-blue-400" />}
        {odeme.tip === 'Fatura' && <FileText className="w-4 h-4 text-orange-400" />}
        {odeme.tip === 'Kapora' && <Receipt className="w-4 h-4 text-purple-400" />}
        {odeme.tip === 'Demirbaş' && <Building className="w-4 h-4 text-gray-400" />}
        <span className="text-white">{odeme.tip}</span>
      </div>
    ),
    referans: (
      <code className="text-xs bg-gray-800 px-2 py-1 rounded text-emerald-300">{odeme.referans}</code>
    ),
    sonOdeme: (
      <div className={`text-sm ${
        new Date(odeme.sonOdeme) < new Date() ? 'text-red-400' : 'text-amber-400'
      }`}>
        {odeme.sonOdeme}
      </div>
    ),
    durum: (
      <Badge 
        variant={odeme.durum === 'Onaylandı' ? 'success' : odeme.durum === 'Bekliyor' ? 'warning' : odeme.durum === 'İptal' ? 'error' : 'info'}
        className={
          odeme.durum === 'Onaylandı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          odeme.durum === 'Bekliyor' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          odeme.durum === 'İptal' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
      >
        {odeme.durum === 'Onaylandı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         odeme.durum === 'Bekliyor' ? <Clock className="w-3 h-3 mr-1" /> :
         odeme.durum === 'İptal' ? <AlertCircle className="w-3 h-3 mr-1" /> :
         <TrendingUp className="w-3 h-3 mr-1" />}
        {odeme.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedOdeme(odeme); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        {odeme.durum === 'Onaylandı' && (
          <Button variant="ghost" size="sm" className="text-blue-400">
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
            <Wallet className="w-6 h-6 text-emerald-400" />
            Ödemeler
          </h1>
          <p className="text-gray-400 mt-1">Tahsilat ve ödeme yönetimi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Ödeme
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-emerald-600/20 to-green-600/20 border-emerald-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-400">{stats.toplamOdeme}</div>
              <div className="text-sm text-gray-400">Toplam Ödeme</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm işlemler</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.onayli}</div>
              <div className="text-sm text-gray-400">Onaylı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Başarılı ödemeler</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.bekleyen}</div>
              <div className="text-sm text-gray-400">Bekleyen</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İşlem bekleyen</div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-600/20 to-violet-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Landmark className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">{(stats.toplamTutar / 1000).toFixed(1)}K ₺</div>
              <div className="text-sm text-gray-400">Toplam Tutar</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Hacim göstergesi</div>
        </Card>
      </div>

      {/* Ödeme Türü Dağılımı ve Kanal İstatistikleri */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Ödeme Türü Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Home className="w-4 h-4" />Aidat</span>
                <span className="text-blue-400">{stats.aidat} ödeme</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.aidat / stats.toplamOdeme) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><FileText className="w-4 h-4" />Fatura</span>
                <span className="text-orange-400">{stats.fatura} ödeme</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" style={{ width: `${(stats.fatura / stats.toplamOdeme) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Receipt className="w-4 h-4" />Kapora</span>
                <span className="text-purple-400">{stats.kapora} ödeme</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full" style={{ width: `${(stats.kapora / stats.toplamOdeme) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Building className="w-4 h-4" />Demirbaş</span>
                <span className="text-gray-400">{stats.demirbas} ödeme</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-gray-500 to-slate-500 rounded-full" style={{ width: `${(stats.demirbas / stats.toplamOdeme) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Ödeme Kanalları" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {kanallar.map(kanal => {
              const kanalSayisi = odemeData.filter(o => o.kanal === kanal).length;
              return (
                <div key={kanal} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      {kanal === 'Kredi Kartı' && <CreditCard className="w-4 h-4 text-blue-400" />}
                      {kanal === 'EFT' && <Landmark className="w-4 h-4 text-green-400" />}
                      {kanal === 'Nakit' && <Wallet className="w-4 h-4 text-amber-400" />}
                      {kanal === 'Havale' && <TrendingUp className="w-4 h-4 text-purple-400" />}
                      {kanal === 'Sanal POS' && <CreditCard className="w-4 h-4 text-cyan-400" />}
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm">{kanal}</div>
                      <div className="text-xs text-gray-500">{kanalSayisi} işlem</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">{Math.round((kanalSayisi / stats.toplamOdeme) * 100)}%</div>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-500 to-green-500 rounded-full" 
                        style={{ width: `${(kanalSayisi / stats.toplamOdeme) * 100}%` }} 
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
              placeholder="Sakin, referans veya birim ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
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
            <Select
              label="Kanal"
              value={kanalFilter}
              onChange={(e) => setKanalFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Kanallar' },
                ...kanallar.map(k => ({ value: k, label: k }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Ödeme Detayı" size="md">
        {selectedOdeme && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedOdeme.referans}</h3>
                <p className="text-gray-400">{selectedOdeme.sakin} • {selectedOdeme.birim}</p>
              </div>
              <Badge 
                variant={selectedOdeme.durum === 'Onaylandı' ? 'success' : selectedOdeme.durum === 'Bekliyor' ? 'warning' : selectedOdeme.durum === 'İptal' ? 'error' : 'info'}
                className="px-3 py-1"
              >
                {selectedOdeme.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Ödeme Tipi</div>
                <div className="font-medium text-white mt-1">{selectedOdeme.tip}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Ödeme Kanalı</div>
                <div className="font-medium text-white mt-1">{selectedOdeme.kanal}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tutar</div>
                <div className="font-medium text-white mt-1">{selectedOdeme.tutar.toLocaleString('tr-TR')} ₺</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Banka</div>
                <div className="font-medium text-white mt-1">{selectedOdeme.banka}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Ödeme Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedOdeme.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Son Ödeme</div>
                <div className="font-medium text-white mt-1">{selectedOdeme.sonOdeme}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedOdeme.aciklama}</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Fatura No</div>
                <div className="font-medium text-white mt-1">{selectedOdeme.fatura}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Vade</div>
                <div className="font-medium text-white mt-1">{selectedOdeme.vade}</div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              {selectedOdeme.durum === 'Onaylandı' && (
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
