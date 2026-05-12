import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, FileHeart, Check, Clock3, Undo2, User, Mail, Smartphone, Globe, Shield, FileText, Calendar, AlertCircle, CheckCircle, XCircle, RefreshCw, Archive } from 'lucide-react';

export default function KullaniciRizalariPage() {
  const [search, setSearch] = useState('');
  const [turFilter, setTurFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [kanalFilter, setKanalFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRiza, setSelectedRiza] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi kullanıcı rızası verileri
  const rizaData = [
    { id: 1, kullanici: 'Ali Veli', email: 'ali.veli@site.com', tur: 'Pazarlama iletişimi', versiyon: 'v2.4', tarih: '2025-01-10', kanal: 'Portal', durum: 'Onaylı', iptalHakki: '30 gün', ip: '185.22.14.90', aciklama: 'E-posta ve SMS bildirimlerine onay verdi' },
    { id: 2, kullanici: 'Fatma Yılmaz', email: 'fatma.yilmaz@site.com', tur: 'Push bildirim', versiyon: 'v1.2', tarih: '2025-03-02', kanal: 'Mobil', durum: 'Onaylı', iptalHakki: '30 gün', ip: '212.154.5.88', aciklama: 'Mobil uygulama bildirimlerine onay verdi' },
    { id: 3, kullanici: 'Hasan Demir', email: 'hasan.demir@site.com', tur: 'Kişisel veri işleme', versiyon: 'v2.4', tarih: '2024-11-20', kanal: 'E-posta', durum: 'Geri çekildi', iptalHakki: '—', ip: '88.217.182.45', aciklama: 'KVKK kapsamında rızasını geri çekti' },
    { id: 4, kullanici: 'Ayşe Kaya', email: 'ayse.kaya@site.com', tur: 'Çerezler', versiyon: 'v1.1', tarih: '2025-05-01', kanal: 'Portal', durum: 'Bekliyor', iptalHakki: '—', ip: '192.168.1.100', aciklama: 'Çerez politikası onayı bekleniyor' },
    { id: 5, kullanici: 'Mehmet Çelik', email: 'mehmet.celik@site.com', tur: 'Veri paylaşımı', versiyon: 'v2.0', tarih: '2025-04-15', kanal: 'Portal', durum: 'Onaylı', iptalHakki: '60 gün', ip: '185.22.14.91', aciklama: 'Third party hizmetlerle veri paylaşımına onay' },
    { id: 6, kullanici: 'Zeynep Ak', email: 'zeynep.ak@site.com', tur: 'Konum verileri', versiyon: 'v1.0', tarih: '2025-02-28', kanal: 'Mobil', durum: 'Onaylı', iptalHakki: '30 gün', ip: '212.154.5.89', aciklama: 'GPS konum verisi kullanımına onay' },
  ];

  // Filtreleme
  const filteredData = rizaData.filter(riza => {
    const matchesSearch = riza.kullanici.toLowerCase().includes(search.toLowerCase()) ||
                         riza.email.toLowerCase().includes(search.toLowerCase()) ||
                         riza.tur.toLowerCase().includes(search.toLowerCase());
    const matchesTur = !turFilter || riza.tur === turFilter;
    const matchesDurum = !durumFilter || riza.durum === durumFilter;
    const matchesKanal = !kanalFilter || riza.kanal === kanalFilter;
    return matchesSearch && matchesTur && matchesDurum && matchesKanal;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamRiza: rizaData.length,
    onayli: rizaData.filter(r => r.durum === 'Onaylı').length,
    bekleyen: rizaData.filter(r => r.durum === 'Bekliyor').length,
    geriCekildi: rizaData.filter(r => r.durum === 'Geri çekildi').length,
    portal: rizaData.filter(r => r.kanal === 'Portal').length,
    mobil: rizaData.filter(r => r.kanal === 'Mobil').length,
    eposta: rizaData.filter(r => r.kanal === 'E-posta').length,
  };

  const turler = [...new Set(rizaData.map(r => r.tur))];
  const durumlar = [...new Set(rizaData.map(r => r.durum))];
  const kanallar = [...new Set(rizaData.map(r => r.kanal))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'kullanici', title: 'Kullanıcı' },
    { key: 'tur', title: 'Rıza Türü' },
    { key: 'versiyon', title: 'Versiyon' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'kanal', title: 'Kanal' },
    { key: 'iptalHakki', title: 'İptal Hakkı' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(riza => ({
    ...riza,
    kullanici: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
          <User className="w-4 h-4 text-pink-400" />
        </div>
        <div>
          <div className="font-medium text-white">{riza.kullanici}</div>
          <div className="text-xs text-gray-500">{riza.email}</div>
        </div>
      </div>
    ),
    tur: (
      <div className="flex items-center gap-2">
        <FileHeart className="w-4 h-4 text-rose-400" />
        <span className="text-white">{riza.tur}</span>
      </div>
    ),
    versiyon: (
      <Badge variant="info" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
        {riza.versiyon}
      </Badge>
    ),
    kanal: (
      <div className="flex items-center gap-2">
        {riza.kanal === 'Portal' && <Globe className="w-4 h-4 text-blue-400" />}
        {riza.kanal === 'Mobil' && <Smartphone className="w-4 h-4 text-green-400" />}
        {riza.kanal === 'E-posta' && <Mail className="w-4 h-4 text-amber-400" />}
        <span className="text-white">{riza.kanal}</span>
      </div>
    ),
    iptalHakki: (
      <div className="text-center">
        <div className="font-medium text-white">{riza.iptalHakki}</div>
        {riza.iptalHakki !== '—' && <div className="text-xs text-gray-500">kaldı</div>}
      </div>
    ),
    durum: (
      <Badge 
        variant={riza.durum === 'Onaylı' ? 'success' : riza.durum === 'Bekliyor' ? 'warning' : 'error'}
        className={
          riza.durum === 'Onaylı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          riza.durum === 'Bekliyor' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-red-500/20 text-red-400 border-red-500/30'
        }
      >
        {riza.durum === 'Onaylı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         riza.durum === 'Bekliyor' ? <Clock3 className="w-3 h-3 mr-1" /> :
         <XCircle className="w-3 h-3 mr-1" />}
        {riza.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedRiza(riza); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        {riza.durum === 'Onaylı' && (
          <Button variant="ghost" size="sm" className="text-red-400">
            <Undo2 className="w-4 h-4" />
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
            <FileHeart className="w-6 h-6 text-pink-400" />
            Kullanıcı Rızaları
          </h1>
          <p className="text-gray-400 mt-1">KVKK kapsamında kullanıcı onayları ve rıza yönetimi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Rıza
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-pink-600/20 to-rose-600/20 border-pink-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center">
              <FileHeart className="w-5 h-5 text-pink-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-pink-400">{stats.toplamRiza}</div>
              <div className="text-sm text-gray-400">Toplam Rıza</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm zamanlar</div>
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
          <div className="text-xs text-gray-500">Aktif rızalar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Clock3 className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.bekleyen}</div>
              <div className="text-sm text-gray-400">Bekleyen</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Onay bekliyor</div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <Undo2 className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.geriCekildi}</div>
              <div className="text-sm text-gray-400">Geri Çekildi</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İptal edilen</div>
        </Card>
      </div>

      {/* Kanal Dağılımı ve Son Aktivite */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Kanal Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Globe className="w-4 h-4" />Portal</span>
                <span className="text-blue-400">{stats.portal} rıza</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.portal / stats.toplamRiza) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Smartphone className="w-4 h-4" />Mobil</span>
                <span className="text-green-400">{stats.mobil} rıza</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.mobil / stats.toplamRiza) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Mail className="w-4 h-4" />E-posta</span>
                <span className="text-amber-400">{stats.eposta} rıza</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: `${(stats.eposta / stats.toplamRiza) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Son Rıza İşlemleri" className="h-64">
          <div className="space-y-3 overflow-auto max-h-48">
            {rizaData.slice(0, 5).map(riza => (
              <div key={riza.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    riza.durum === 'Onaylı' ? 'bg-green-500/20' : 
                    riza.durum === 'Bekliyor' ? 'bg-amber-500/20' : 'bg-red-500/20'
                  }`}>
                    {riza.durum === 'Onaylı' ? <CheckCircle className="w-4 h-4 text-green-400" /> :
                     riza.durum === 'Bekliyor' ? <Clock3 className="w-4 h-4 text-amber-400" /> :
                     <XCircle className="w-4 h-4 text-red-400" />}
                  </div>
                  <div>
                    <div className="font-medium text-white text-sm">{riza.kullanici}</div>
                    <div className="text-xs text-gray-500">{riza.tur}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={riza.durum === 'Onaylı' ? 'success' : riza.durum === 'Bekliyor' ? 'warning' : 'error'} className="text-xs">
                    {riza.durum}
                  </Badge>
                  <div className="text-xs text-gray-500">{riza.tarih}</div>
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
              placeholder="Kullanıcı, e-posta veya rıza türü ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Rıza Türü"
              value={turFilter}
              onChange={(e) => setTurFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Türler' },
                ...turler.map(t => ({ value: t, label: t }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Rıza Detayı" size="md">
        {selectedRiza && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedRiza.kullanici}</h3>
                <p className="text-gray-400">{selectedRiza.email}</p>
              </div>
              <Badge 
                variant={selectedRiza.durum === 'Onaylı' ? 'success' : selectedRiza.durum === 'Bekliyor' ? 'warning' : 'error'}
                className="px-3 py-1"
              >
                {selectedRiza.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Rıza Türü</div>
                <div className="font-medium text-white mt-1">{selectedRiza.tur}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Versiyon</div>
                <div className="font-medium text-white mt-1">{selectedRiza.versiyon}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tarih</div>
                <div className="font-medium text-white mt-1">{selectedRiza.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kanal</div>
                <div className="font-medium text-white mt-1">{selectedRiza.kanal}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">İptal Hakkı</div>
                <div className="font-medium text-white mt-1">{selectedRiza.iptalHakki}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">IP Adresi</div>
                <div className="font-medium text-white mt-1">{selectedRiza.ip}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedRiza.aciklama}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              {selectedRiza.durum === 'Onaylı' && (
                <Button variant="primary" leftIcon={<Undo2 className="w-4 h-4" />} className="bg-red-600 hover:bg-red-700">Rızayı Geri Çek</Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
