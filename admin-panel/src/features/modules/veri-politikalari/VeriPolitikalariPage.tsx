import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Scale, FileCheck, Edit3, Archive, FileText, Calendar, Shield, Globe, Database, Clock, AlertCircle, CheckCircle, XCircle, RefreshCw, Users, Lock, Key } from 'lucide-react';

export default function VeriPolitikalariPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [kapsamFilter, setKapsamFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPolitika, setSelectedPolitika] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi veri politikası verileri
  const politikaData = [
    { id: 1, ad: 'KVKK Aydınlatma Metni', versiyon: 'v2.4', yayinTarihi: '2025-01-15', gecerlilik: '2025-12-31', kapsam: 'Portal', durum: 'Yürürlükte', onaylayan: 'Yönetim Kurulu', aciklama: 'Kişisel verilerin işlenmesi ve korunması', kategori: 'Hukuki' },
    { id: 2, ad: 'Çerez Politikası', versiyon: 'v1.1', yayinTarihi: '2024-09-01', gecerlilik: '2025-08-31', kapsam: 'Web', durum: 'Yürürlükte', onaylayan: 'IT Direktörü', aciklama: 'Web sitesi çerez kullanımı ve yönetimi', kategori: 'Teknik' },
    { id: 3, ad: 'Veri Saklama Süreleri', versiyon: 'v3.0', yayinTarihi: '2025-03-01', gecerlilik: '2026-02-28', kapsam: 'Tüm sistem', durum: 'Taslak', onaylayan: '-', aciklama: 'Veri saklama ve imha prosedürleri', kategori: 'Operasyonel' },
    { id: 4, ad: 'İşlem Günlükleri Politikası', versiyon: 'v1.0', yayinTarihi: '2024-06-01', gecerlilik: '2025-05-31', kapsam: 'Denetim', durum: 'Arşiv', onaylayan: 'Denetim Komitesi', aciklama: 'Sistem loglarının tutulması ve saklanması', kategori: 'Güvenlik' },
    { id: 5, ad: 'Veri İhlal Bildirim Süreçleri', versiyon: 'v1.2', yayinTarihi: '2025-02-10', gecerlilik: '2026-02-09', kapsam: 'Tüm sistem', durum: 'Yürürlükte', onaylayan: 'Veri Koruma Sorumlusu', aciklama: 'Veri ihlallerinin bildirimi ve yönetimi', kategori: 'Güvenlik' },
    { id: 6, ad: 'Çalışan Veri İşleme Politikası', versiyon: 'v2.1', yayinTarihi: '2024-11-20', gecerlilik: '2025-11-19', kapsam: 'İK', durum: 'Yürürlükte', onaylayan: 'İK Direktörü', aciklama: 'Çalışan verilerinin işlenmesi ve korunması', kategori: 'İK' },
  ];

  // Filtreleme
  const filteredData = politikaData.filter(politika => {
    const matchesSearch = politika.ad.toLowerCase().includes(search.toLowerCase()) ||
                         politika.aciklama.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || politika.durum === durumFilter;
    const matchesKapsam = !kapsamFilter || politika.kapsam === kapsamFilter;
    return matchesSearch && matchesDurum && matchesKapsam;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamPolitika: politikaData.length,
    yururlukte: politikaData.filter(p => p.durum === 'Yürürlükte').length,
    taslak: politikaData.filter(p => p.durum === 'Taslak').length,
    arsiv: politikaData.filter(p => p.durum === 'Arşiv').length,
    portal: politikaData.filter(p => p.kapsam === 'Portal').length,
    web: politikaData.filter(p => p.kapsam === 'Web').length,
    sistem: politikaData.filter(p => p.kapsam === 'Tüm sistem').length,
  };

  const durumlar = [...new Set(politikaData.map(p => p.durum))];
  const kapsamlar = [...new Set(politikaData.map(p => p.kapsam))];
  const kategoriler = [...new Set(politikaData.map(p => p.kategori))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'ad', title: 'Politika Adı' },
    { key: 'versiyon', title: 'Versiyon' },
    { key: 'yayinTarihi', title: 'Yayın/Geçerlilik' },
    { key: 'kapsam', title: 'Kapsam' },
    { key: 'kategori', title: 'Kategori' },
    { key: 'onaylayan', title: 'Onaylayan' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(politika => ({
    ...politika,
    ad: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-slate-500/20 flex items-center justify-center">
          <FileText className="w-4 h-4 text-slate-400" />
        </div>
        <div>
          <div className="font-medium text-white">{politika.ad}</div>
          <div className="text-xs text-gray-500">{politika.aciklama}</div>
        </div>
      </div>
    ),
    versiyon: (
      <Badge variant="info" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
        {politika.versiyon}
      </Badge>
    ),
    yayinTarihi: (
      <div className="text-sm">
        <div className="font-medium text-white">{politika.yayinTarihi}</div>
        <div className="text-xs text-gray-500">{politika.gecerlilik}</div>
      </div>
    ),
    kapsam: (
      <div className="flex items-center gap-2">
        {politika.kapsam === 'Portal' && <Globe className="w-4 h-4 text-blue-400" />}
        {politika.kapsam === 'Web' && <Database className="w-4 h-4 text-green-400" />}
        {politika.kapsam === 'Tüm sistem' && <Shield className="w-4 h-4 text-purple-400" />}
        {politika.kapsam === 'İK' && <Users className="w-4 h-4 text-amber-400" />}
        {politika.kapsam === 'Denetim' && <Lock className="w-4 h-4 text-red-400" />}
        <span className="text-white">{politika.kapsam}</span>
      </div>
    ),
    kategori: (
      <Badge variant="secondary" className="bg-gray-500/20 text-gray-400 border-gray-500/30">
        {politika.kategori}
      </Badge>
    ),
    onaylayan: (
      <div className="text-sm">
        <div className="font-medium text-white">{politika.onaylayan || '-'}</div>
      </div>
    ),
    durum: (
      <Badge 
        variant={politika.durum === 'Yürürlükte' ? 'success' : politika.durum === 'Taslak' ? 'warning' : 'info'}
        className={
          politika.durum === 'Yürürlükte' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          politika.durum === 'Taslak' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-gray-500/20 text-gray-400 border-gray-500/30'
        }
      >
        {politika.durum === 'Yürürlükte' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         politika.durum === 'Taslak' ? <Edit3 className="w-3 h-3 mr-1" /> :
         <Archive className="w-3 h-3 mr-1" />}
        {politika.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedPolitika(politika); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <Download className="w-4 h-4" />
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
            <Scale className="w-6 h-6 text-slate-400" />
            Veri Politikaları
          </h1>
          <p className="text-gray-400 mt-1">KVKK ve veri koruma politikaları yönetimi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Tümünü İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Politika
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-slate-600/20 to-gray-600/20 border-slate-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-slate-500/20 flex items-center justify-center">
              <Scale className="w-5 h-5 text-slate-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-400">{stats.toplamPolitika}</div>
              <div className="text-sm text-gray-400">Toplam Politika</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">{kategoriler.length} kategori</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.yururlukte}</div>
              <div className="text-sm text-gray-400">Yürürlükte</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Aktif politikalar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Edit3 className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.taslak}</div>
              <div className="text-sm text-gray-400">Taslak</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Onay bekleyen</div>
        </Card>

        <Card className="bg-gradient-to-br from-gray-600/20 to-zinc-600/20 border-gray-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gray-500/20 flex items-center justify-center">
              <Archive className="w-5 h-5 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-400">{stats.arsiv}</div>
              <div className="text-sm text-gray-400">Arşiv</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Pasif politikalar</div>
        </Card>
      </div>

      {/* Kategori Dağılımı ve Son Güncellemeler */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Kategori Bazında Dağılım" className="h-64">
          <div className="space-y-3 overflow-auto max-h-48">
            {kategoriler.map(kategori => {
              const kategoriPolitikalar = politikaData.filter(p => p.kategori === kategori);
              return (
                <div key={kategori} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-500/20 flex items-center justify-center">
                      <FileText className="w-4 h-4 text-slate-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm">{kategori}</div>
                      <div className="text-xs text-gray-500">{kategoriPolitikalar.length} politika</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">{kategoriPolitikalar.filter(p => p.durum === 'Yürürlükte').length} aktif</div>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-slate-500 to-gray-500 rounded-full" 
                        style={{ width: `${(kategoriPolitikalar.length / stats.toplamPolitika) * 100}%` }} 
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Son Güncellenen Politikalar" className="h-64">
          <div className="space-y-3 overflow-auto max-h-48">
            {politikaData.slice(0, 5).map(politika => (
              <div key={politika.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    politika.durum === 'Yürürlükte' ? 'bg-green-500/20' : 
                    politika.durum === 'Taslak' ? 'bg-amber-500/20' : 'bg-gray-500/20'
                  }`}>
                    {politika.durum === 'Yürürlükte' ? <CheckCircle className="w-4 h-4 text-green-400" /> :
                     politika.durum === 'Taslak' ? <Edit3 className="w-4 h-4 text-amber-400" /> :
                     <Archive className="w-4 h-4 text-gray-400" />}
                  </div>
                  <div>
                    <div className="font-medium text-white text-sm">{politika.ad}</div>
                    <div className="text-xs text-gray-500">{politika.versiyon} • {politika.kapsam}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={politika.durum === 'Yürürlükte' ? 'success' : politika.durum === 'Taslak' ? 'warning' : 'info'} className="text-xs">
                    {politika.durum}
                  </Badge>
                  <div className="text-xs text-gray-500">{politika.yayinTarihi}</div>
                </div>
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
              placeholder="Politika adı veya açıklama ara..."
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
              label="Kapsam"
              value={kapsamFilter}
              onChange={(e) => setKapsamFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Kapsamlar' },
                ...kapsamlar.map(k => ({ value: k, label: k }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Politika Detayı" size="md">
        {selectedPolitika && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedPolitika.ad}</h3>
                <p className="text-gray-400">{selectedPolitika.aciklama}</p>
              </div>
              <Badge 
                variant={selectedPolitika.durum === 'Yürürlükte' ? 'success' : selectedPolitika.durum === 'Taslak' ? 'warning' : 'info'}
                className="px-3 py-1"
              >
                {selectedPolitika.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Versiyon</div>
                <div className="font-medium text-white mt-1">{selectedPolitika.versiyon}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kategori</div>
                <div className="font-medium text-white mt-1">{selectedPolitika.kategori}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Yayın Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedPolitika.yayinTarihi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Geçerlilik</div>
                <div className="font-medium text-white mt-1">{selectedPolitika.gecerlilik}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kapsam</div>
                <div className="font-medium text-white mt-1">{selectedPolitika.kapsam}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Onaylayan</div>
                <div className="font-medium text-white mt-1">{selectedPolitika.onaylayan || '-'}</div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="primary" leftIcon={<Download className="w-4 h-4" />}>İndir</Button>
              {selectedPolitika.durum === 'Taslak' && (
                <Button variant="primary" leftIcon={<CheckCircle className="w-4 h-4" />} className="bg-green-600 hover:bg-green-700">Onayla</Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
