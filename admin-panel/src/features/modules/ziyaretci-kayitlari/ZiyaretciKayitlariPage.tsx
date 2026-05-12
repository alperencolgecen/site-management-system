import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Users, Clock, CheckCircle, XCircle, AlertTriangle, Activity, CreditCard, Phone, Mail, MapPin, Calendar, User, FileText, LogOut } from 'lucide-react';

export default function ZiyaretciKayitlariPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedZiyaretci, setSelectedZiyaretci] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const ziyaretciData = [
    { id: 1, ad: 'Can Demir', kimlik: '***901', ziyaretEdilen: 'Ali Veli / A-101', giris: '2025-05-12 10:05', cikis: '—', durum: 'İçeride', kartNo: 'Z-1044', telefon: '0532 123 4567', email: 'can.demir@email.com', firma: 'Demir Ltd.', ziyaretAmaci: 'İş', plaka: '34ABC123', aracTipi: 'Otomobil', kaydeden: 'Ahmet Yılmaz', notlar: 'Önceden randevulu', acilDurum: 'Hayır' },
    { id: 2, ad: 'Servis Teknik', kimlik: 'Şirket kartı', ziyaretEdilen: 'Site yönetimi', giris: '2025-05-11 14:20', cikis: '2025-05-11 16:05', durum: 'Çıkış yapıldı', kartNo: 'Z-1038', telefon: '0532 234 5678', email: 'servis@teknik.com', firma: 'Teknik Servis A.Ş.', ziyaretAmaci: 'Bakım', plaka: '06XYZ789', aracTipi: 'Kamyonet', kaydeden: 'Mehmet Kaya', notlar: 'Klima bakımı yapıldı', acilDurum: 'Hayır' },
    { id: 3, ad: 'Ayşe Yurt', kimlik: '***442', ziyaretEdilen: 'Fatma Yılmaz / B-205', giris: '2025-05-10 18:12', cikis: '2025-05-10 19:40', durum: 'Çıkış yapıldı', kartNo: 'Z-1021', telefon: '0532 345 6789', email: 'ayse.yurt@email.com', firma: '—', ziyaretAmaci: 'Ziyaret', plaka: '34DEF456', aracTipi: 'Otomobil', kaydeden: 'Veli Çelik', notlar: 'Akşam yemeği daveti', acilDurum: 'Hayır' },
    { id: 4, ad: 'Lojistik Personel', kimlik: 'Şirket kartı', ziyaretEdilen: 'Depo sorumlusu', giris: '2025-05-12 08:30', cikis: '—', durum: 'İçeride', kartNo: 'Z-1055', telefon: '0532 456 7890', email: 'lojistik@firma.com', firma: 'Lojistik Hizmet', ziyaretAmaci: 'Teslimat', plaka: '34GHI789', aracTipi: 'Kamyon', kaydeden: 'Ayşe Demir', notlar: 'Paket teslimatı', acilDurum: 'Hayır' },
    { id: 5, ad: 'Mehmet Ak', kimlik: '***789', ziyaretEdilen: 'Hasan Ak / C-301', giris: '2025-05-11 11:15', cikis: '2025-05-11 14:30', durum: 'Çıkış yapıldı', kartNo: 'Z-1033', telefon: '0532 567 8901', email: 'mehmet.ak@email.com', firma: '—', ziyaretAmaci: 'İş', plaka: '34JKL012', aracTipi: 'Otomobil', kaydeden: 'Fatma Kaya', notlar: 'Proje toplantısı', acilDurum: 'Hayır' },
    { id: 6, ad: 'Temizlik Ekibi', kimlik: 'Şirket kartı', ziyaretEdilen: 'Site yönetimi', giris: '2025-05-11 07:00', cikis: '2025-05-11 09:15', durum: 'Çıkış yapıldı', kartNo: 'Z-1012', telefon: '0532 678 9012', email: 'temizlik@hizmet.com', firma: 'Temizlik Hizmetleri', ziyaretAmaci: 'Temizlik', plaka: '34MNO345', aracTipi: 'Panelvan', kaydeden: 'Hasan Ak', notlar: 'Genel temizlik', acilDurum: 'Hayır' },
    { id: 7, ad: 'Zeynep Çelik', kimlik: '***234', ziyaretEdilen: 'Ali Demir / D-102', giris: '2025-05-12 09:45', cikis: '—', durum: 'İçeride', kartNo: 'Z-1067', telefon: '0532 789 0123', email: 'zeynep.celik@email.com', firma: '—', ziyaretAmaci: 'Aile ziyareti', plaka: '34PQR678', aracTipi: 'Otomobil', kaydeden: 'Zeynep Ak', notlar: 'Aile üyesi', acilDurum: 'Hayır' },
    { id: 8, ad: 'Güvenlik Denetim', kimlik: 'Resmi kart', ziyaretEdilen: 'Site yönetimi', giris: '2025-05-10 10:00', cikis: '2025-05-10 12:30', durum: 'Çıkış yapıldı', kartNo: 'Z-0999', telefon: '0532 890 1234', email: 'denetim@guvenlik.gov', firma: 'Belediye', ziyaretAmaci: 'Denetim', plaka: '06STU456', aracTipi: 'Resmi', kaydeden: 'Ali Demir', notlar: 'Yıllık güvenlik denetimi', acilDurum: 'Resmi' },
  ];

  const filteredData = ziyaretciData.filter(ziyaretci => {
    const matchesSearch = ziyaretci.ad.toLowerCase().includes(search.toLowerCase()) ||
                         ziyaretci.ziyaretEdilen.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || ziyaretci.durum === durumFilter;
    return matchesSearch && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamZiyaretci: ziyaretciData.length,
    iceride: ziyaretciData.filter(z => z.durum === 'İçeride').length,
    cikisYapildi: ziyaretciData.filter(z => z.durum === 'Çıkış yapıldı').length,
    aktifKart: ziyaretciData.filter(z => z.durum === 'İçeride').length,
    bugunGiris: ziyaretciData.filter(z => z.giris.startsWith('2025-05-12')).length,
    bugunCikis: ziyaretciData.filter(z => z.cikis.startsWith('2025-05-12')).length,
    firmaZiyareti: ziyaretciData.filter(z => z.firma !== '—').length,
    bireyselZiyaret: ziyaretciData.filter(z => z.firma === '—').length,
  };

  const durumlar = [...new Set(ziyaretciData.map(z => z.durum))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'ad', title: 'Ziyaretçi' },
    { key: 'kimlik', title: 'Kimlik' },
    { key: 'kime', title: 'Ziyaret Edilen' },
    { key: 'giris', title: 'Giriş' },
    { key: 'cikis', title: 'Çıkış' },
    { key: 'kartNo', title: 'Kart' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(ziyaretci => ({
    ...ziyaretci,
    ad: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{ziyaretci.ad}</div>
        <div className="text-xs text-gray-500 mt-1">{ziyaretci.firma !== '—' ? ziyaretci.firma : 'Bireysel'}</div>
        <div className="text-xs text-blue-400 mt-1">{ziyaretci.telefon}</div>
      </div>
    ),
    kimlik: (
      <div className="flex items-center gap-2">
        <CreditCard className="w-4 h-4 text-gray-400" />
        <span className="text-white">{ziyaretci.kimlik}</span>
      </div>
    ),
    kime: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{ziyaretci.ziyaretEdilen}</div>
        <div className="text-xs text-gray-500 mt-1">{ziyaretci.ziyaretAmaci}</div>
      </div>
    ),
    giris: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <span className="text-white">{ziyaretci.giris}</span>
      </div>
    ),
    cikis: (
      <div className="flex items-center gap-2">
        <LogOut className="w-4 h-4 text-gray-400" />
        <span className={`text-sm ${
          ziyaretci.cikis === '—' ? 'text-amber-400' : 'text-white'
        }`}>
          {ziyaretci.cikis}
        </span>
      </div>
    ),
    kartNo: (
      <div className="flex items-center gap-2">
        <CreditCard className="w-4 h-4 text-gray-400" />
        <span className="text-white font-mono">{ziyaretci.kartNo}</span>
      </div>
    ),
    durum: (
      <Badge 
        variant={ziyaretci.durum === 'İçeride' ? 'warning' : 'success'}
        className={
          ziyaretci.durum === 'İçeride' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-green-500/20 text-green-400 border-green-500/30'
        }
      >
        {ziyaretci.durum === 'İçeride' ? <Activity className="w-3 h-3 mr-1" /> :
         <CheckCircle className="w-3 h-3 mr-1" />}
        {ziyaretci.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedZiyaretci(ziyaretci); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-red-400">
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Users className="w-6 h-6 text-purple-400" />
            Ziyaretçi Kayıtları
          </h1>
          <p className="text-gray-400 mt-1">Giriş — çıkış ve kart takibi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Ziyaretçi Kaydı
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">{stats.toplamZiyaretci}</div>
              <div className="text-sm text-gray-400">Toplam Ziyaretçi</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm kayıtlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Activity className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.iceride}</div>
              <div className="text-sm text-gray-400">İçeride</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Aktif ziyaretçiler</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.cikisYapildi}</div>
              <div className="text-sm text-gray-400">Çıkış Yapıldı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tamamlanan ziyaretler</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.aktifKart}</div>
              <div className="text-sm text-gray-400">Aktif Kart</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Kullanılan kartlar</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Ziyaretçi Tipi Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Users className="w-4 h-4" />Bireysel</span>
                <span className="text-blue-400">{stats.bireyselZiyaret} ziyaretçi</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.bireyselZiyaret / stats.toplamZiyaretci) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Phone className="w-4 h-4" />Firma</span>
                <span className="text-purple-400">{stats.firmaZiyareti} ziyaretçi</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: `${(stats.firmaZiyareti / stats.toplamZiyaretci) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Bugünkü Yoğunluk" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Bugün Giriş</div>
              <div className="text-2xl font-bold text-amber-400">{stats.bugunGiris} ziyaretçi</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Bugün Çıkış</div>
              <div className="text-xl font-bold text-green-400">{stats.bugunCikis} ziyaretçi</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Aktif Ziyaretçiler</div>
              <div className="text-xl font-bold text-blue-400">{stats.iceride} kişi</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama Kalış Süresi</div>
              <div className="text-xl font-bold text-purple-400">2.5 saat</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Ad veya ziyaret edilen ara..."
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Ziyaretçi Detayı" size="md">
        {selectedZiyaretci && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedZiyaretci.ad}</h3>
                <p className="text-gray-400">{selectedZiyaretci.firma !== '—' ? selectedZiyaretci.firma : 'Bireysel Ziyaretçi'}</p>
              </div>
              <Badge 
                variant={selectedZiyaretci.durum === 'İçeride' ? 'warning' : 'success'}
                className="px-3 py-1"
              >
                {selectedZiyaretci.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kimlik</div>
                <div className="font-medium text-white mt-1">{selectedZiyaretci.kimlik}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kart No</div>
                <div className="font-medium text-white mt-1">{selectedZiyaretci.kartNo}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Telefon</div>
                <div className="font-medium text-white mt-1">{selectedZiyaretci.telefon}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">E-posta</div>
                <div className="font-medium text-white mt-1">{selectedZiyaretci.email}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Giriş</div>
                <div className="font-medium text-white mt-1">{selectedZiyaretci.giris}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Çıkış</div>
                <div className="font-medium text-white mt-1">{selectedZiyaretci.cikis}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Ziyaret Amacı</div>
                <div className="font-medium text-white mt-1">{selectedZiyaretci.ziyaretAmaci}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kaydeden</div>
                <div className="font-medium text-white mt-1">{selectedZiyaretci.kaydeden}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ziyaret Edilen</div>
              <div className="text-white">{selectedZiyaretci.ziyaretEdilen}</div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedZiyaretci.notlar}</div>
            </div>

            {selectedZiyaretci.plaka && (
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Araç Bilgileri</div>
                <div className="text-white">Plaka: {selectedZiyaretci.plaka}</div>
                <div className="text-white">Araç Tipi: {selectedZiyaretci.aracTipi}</div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="primary" leftIcon={<LogOut className="w-4 h-4" />}>Çıkış Yap</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
