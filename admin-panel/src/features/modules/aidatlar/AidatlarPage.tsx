import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, CheckCircle, XCircle, Clock, DollarSign, TrendingUp, TrendingDown, Calendar, CreditCard, FileText } from 'lucide-react';

export default function AidatlarPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [donemFilter, setDonemFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAidat, setSelectedAidat] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi aidat verileri
  const aidatData = [
    { id: 1, donem: 'Ocak 2024', birim: 'A-101', sakin: 'Ali Veli', tutar: 500, odemeTarihi: '05.01.2024', odemeTipi: 'Kredi Kartı', durum: 'Ödendi', gecikme: 0, aciklama: 'Düzenli ödeme' },
    { id: 2, donem: 'Ocak 2024', birim: 'B-202', sakin: 'Fatma Yılmaz', tutar: 600, odemeTarihi: '03.01.2024', odemeTipi: 'Banka Transferi', durum: 'Ödendi', gecikme: 0, aciklama: 'Otomatik ödeme' },
    { id: 3, donem: 'Ocak 2024', birim: 'C-305', sakin: 'Hasan Demir', tutar: 500, odemeTarihi: null, odemeTipi: null, durum: 'Bekliyor', gecikme: 10, aciklama: 'Ödeme bekleniyor' },
    { id: 4, donem: 'Ocak 2024', birim: 'A-102', sakin: 'Ayşe Kaya', tutar: 500, odemeTarihi: '15.01.2024', odemeTipi: 'Nakit', durum: 'Ödendi', gecikme: 0, aciklama: 'Kapıda ödeme' },
    { id: 5, donem: 'Ocak 2024', birim: 'B-301', sakin: 'Mehmet Çelik', tutar: 600, odemeTarihi: null, odemeTipi: null, durum: 'Gecikmiş', gecikme: 15, aciklama: 'İkinci uyarı gönderildi' },
    { id: 6, donem: 'Aralık 2023', birim: 'A-101', sakin: 'Ali Veli', tutar: 500, odemeTarihi: '04.12.2023', odemeTipi: 'Kredi Kartı', durum: 'Ödendi', gecikme: 0, aciklama: '' },
    { id: 7, donem: 'Aralık 2023', birim: 'B-202', sakin: 'Fatma Yılmaz', tutar: 600, odemeTarihi: '02.12.2023', odemeTipi: 'Banka Transferi', durum: 'Ödendi', gecikme: 0, aciklama: '' },
    { id: 8, donem: 'Aralık 2023', birim: 'C-305', sakin: 'Hasan Demir', tutar: 500, odemeTarihi: '20.12.2023', odemeTipi: 'Nakit', durum: 'Ödendi', gecikme: 5, aciklama: 'Gecikmeli ödeme' },
  ];

  // Filtreleme
  const filteredData = aidatData.filter(aidat => {
    const matchesSearch = aidat.sakin.toLowerCase().includes(search.toLowerCase()) ||
                         aidat.birim.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || aidat.durum === durumFilter;
    const matchesDonem = !donemFilter || aidat.donem === donemFilter;
    return matchesSearch && matchesDurum && matchesDonem;
  });

  // Pagination
  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamTahakkuk: aidatData.length,
    odenen: aidatData.filter(a => a.durum === 'Ödendi').length,
    bekleyen: aidatData.filter(a => a.durum === 'Bekliyor').length,
    gecikmis: aidatData.filter(a => a.durum === 'Gecikmiş').length,
    toplamGelir: aidatData.filter(a => a.durum === 'Ödendi').reduce((acc, a) => acc + a.tutar, 0),
    bekleyenTutar: aidatData.filter(a => a.durum !== 'Ödendi').reduce((acc, a) => acc + a.tutar, 0),
  };

  const donemler = [...new Set(aidatData.map(a => a.donem))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'donem', title: 'Dönem' },
    { key: 'birimSakin', title: 'Birim / Sakin' },
    { key: 'tutar', title: 'Tutar' },
    { key: 'odeme', title: 'Ödeme Bilgisi' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(aidat => ({
    ...aidat,
    birimSakin: (
      <div>
        <div className="font-medium text-white">{aidat.birim}</div>
        <div className="text-sm text-gray-500">{aidat.sakin}</div>
      </div>
    ),
    tutar: <span className="font-semibold text-white">{aidat.tutar.toLocaleString('tr-TR')} ₺</span>,
    odeme: aidat.durum === 'Ödendi' ? (
      <div className="text-sm">
        <div className="text-green-400">{aidat.odemeTarihi}</div>
        <div className="text-gray-500">{aidat.odemeTipi}</div>
      </div>
    ) : (
      <div className="text-sm text-gray-500">-</div>
    ),
    durum: (
      <Badge 
        variant={aidat.durum === 'Ödendi' ? 'success' : aidat.durum === 'Gecikmiş' ? 'danger' : 'warning'}
        className={
          aidat.durum === 'Ödendi' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          aidat.durum === 'Gecikmiş' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {aidat.durum === 'Ödendi' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         aidat.durum === 'Gecikmiş' ? <XCircle className="w-3 h-3 mr-1" /> :
         <Clock className="w-3 h-3 mr-1" />}
        {aidat.durum}
        {aidat.gecikme > 0 && <span className="ml-1">({aidat.gecikme} gün)</span>}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedAidat(aidat); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        {aidat.durum !== 'Ödendi' && (
          <Button variant="ghost" size="sm" className="text-green-400">
            <CheckCircle className="w-4 h-4" />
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
          <h1 className="text-2xl font-bold text-white">Aidat Yönetimi</h1>
          <p className="text-gray-400 mt-1">Aidat tahakkuk ve tahsilat işlemleri</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>
            Rapor Al
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Tahakkuk
          </Button>
        </div>
      </div>

      {/* Finansal Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.odenen}</div>
              <div className="text-sm text-gray-400">Ödenen</div>
            </div>
          </div>
          <div className="text-lg font-semibold text-white">{stats.toplamGelir.toLocaleString('tr-TR')} ₺</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.bekleyen}</div>
              <div className="text-sm text-gray-400">Bekliyor</div>
            </div>
          </div>
          <div className="text-lg font-semibold text-white">
            {aidatData.filter(a => a.durum === 'Bekliyor').reduce((acc, a) => acc + a.tutar, 0).toLocaleString('tr-TR')} ₺
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.gecikmis}</div>
              <div className="text-sm text-gray-400">Gecikmiş</div>
            </div>
          </div>
          <div className="text-lg font-semibold text-white">
            {aidatData.filter(a => a.durum === 'Gecikmiş').reduce((acc, a) => acc + a.tutar, 0).toLocaleString('tr-TR')} ₺
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamTahakkuk}</div>
              <div className="text-sm text-gray-400">Toplam Tahakkuk</div>
            </div>
          </div>
          <div className="text-lg font-semibold text-white">
            {(stats.toplamGelir + stats.bekleyenTutar).toLocaleString('tr-TR')} ₺
          </div>
        </Card>
      </div>

      {/* Grafik Bölümü */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Aylık Aidat Özeti" className="h-64">
          <div className="h-full flex flex-col items-center justify-center">
            <div className="w-full space-y-4 px-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Ödeme Oranı</span>
                  <span className="text-green-400">%75</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: '75%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Gecikme Oranı</span>
                  <span className="text-red-400">%12.5</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-red-500 to-rose-500 rounded-full" style={{ width: '12.5%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Bekleyen</span>
                  <span className="text-amber-400">%12.5</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: '12.5%' }} />
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Son Tahsilatlar" className="h-64">
          <div className="space-y-3 overflow-auto max-h-48">
            {aidatData.filter(a => a.durum === 'Ödendi').slice(0, 5).map(aidat => (
              <div key={aidat.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <div className="font-medium text-white text-sm">{aidat.sakin}</div>
                    <div className="text-xs text-gray-500">{aidat.birim} • {aidat.odemeTarihi}</div>
                  </div>
                </div>
                <div className="font-semibold text-green-400">+{aidat.tutar.toLocaleString('tr-TR')} ₺</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Tablo ve Filtreler */}
      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Sakin adı veya birim ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              placeholder="Dönem"
              value={donemFilter}
              onChange={(e) => setDonemFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Dönemler' },
                ...donemler.map(d => ({ value: d, label: d }))
              ]}
              className="w-40"
            />
            <Select
              placeholder="Durum"
              value={durumFilter}
              onChange={(e) => setDurumFilter(e.target.value)}
              options={[
                { value: '', label: 'Tümü' },
                { value: 'Ödendi', label: 'Ödendi' },
                { value: 'Bekliyor', label: 'Bekliyor' },
                { value: 'Gecikmiş', label: 'Gecikmiş' },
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Aidat Detayı" size="md">
        {selectedAidat && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedAidat.sakin}</h3>
                <p className="text-gray-400">{selectedAidat.birim}</p>
              </div>
              <Badge 
                variant={selectedAidat.durum === 'Ödendi' ? 'success' : selectedAidat.durum === 'Gecikmiş' ? 'danger' : 'warning'}
                className="text-lg px-3 py-1"
              >
                {selectedAidat.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Dönem</div>
                <div className="font-medium text-white">{selectedAidat.donem}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tutar</div>
                <div className="font-medium text-white text-xl">{selectedAidat.tutar.toLocaleString('tr-TR')} ₺</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Ödeme Tarihi</div>
                <div className="font-medium text-white">{selectedAidat.odemeTarihi || '-'}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Ödeme Tipi</div>
                <div className="font-medium text-white">{selectedAidat.odemeTipi || '-'}</div>
              </div>
              {selectedAidat.gecikme > 0 && (
                <div className="bg-red-500/10 rounded-lg p-3 border border-red-500/30">
                  <div className="text-sm text-red-400">Gecikme</div>
                  <div className="font-medium text-red-400">{selectedAidat.gecikme} gün</div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              {selectedAidat.durum !== 'Ödendi' && (
                <Button variant="primary" leftIcon={<CheckCircle className="w-4 h-4" />}>Ödendi İşaretle</Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
