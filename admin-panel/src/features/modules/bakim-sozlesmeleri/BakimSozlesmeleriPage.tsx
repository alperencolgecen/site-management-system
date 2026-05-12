import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, FileSignature, ShieldCheck, BellRing, Wallet, Calendar, Building, AlertTriangle, CheckCircle, Clock, TrendingUp, DollarSign, FileText, RefreshCw, AlertCircle } from 'lucide-react';

export default function BakimSozlesmeleriPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [firmaFilter, setFirmaFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSozlesme, setSelectedSozlesme] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi bakım sözleşmesi verileri
  const bakimSozlesmeData = [
    { id: 1, firma: 'Asansör A.Ş.', konu: 'Periyodik bakım', baslangic: '2024-01-01', bitis: '2025-12-31', tutarAy: 12000, otomatikYenileme: true, durum: 'Aktif', telefon: '0212 555 0101', email: 'info@asansor.com.tr', adres: 'İstanbul/Maslak', aciklama: '4 asansörün aylık periyodik bakım ve 7/24 acil müdahale hizmeti' },
    { id: 2, firma: 'Havuz Ltd.', konu: 'Kimyasal ve filtre', baslangic: '2024-03-01', bitis: '2025-02-28', tutarAy: 4500, otomatikYenileme: true, durum: 'Aktif', telefon: '0212 555 0102', email: 'servis@havuzltd.com', adres: 'Ankara/Çankaya', aciklama: 'Olimpik havuzun su kimyasal analizi ve filtre bakım hizmetleri' },
    { id: 3, firma: 'SecureCam', konu: 'Kamera SLA', baslangic: '2024-06-01', bitis: '2025-05-31', tutarAy: 7800, otomatikYenileme: false, durum: 'Uyarı', telefon: '0212 555 0103', email: 'support@securecam.com', adres: 'İstanbul/Levent', aciklama: '24 kamera sisteminin izleme ve bakım hizmetleri' },
    { id: 4, firma: 'Yeşil Peyzaj', konu: 'Bahçe bakımı', baslangic: '2025-01-01', bitis: '2025-12-31', tutarAy: 9000, otomatikYenileme: true, durum: 'Aktif', telefon: '0212 555 0104', email: 'info@yesilpeyzaj.com', adres: 'İstanbul/Beykoz', aciklama: 'Genel alanların peyzaj bakımı ve çim kesim hizmetleri' },
    { id: 5, firma: 'Jeneratör Pro', konu: 'Aylık servis', baslangic: '2023-08-01', bitis: '2024-07-31', tutarAy: 6000, otomatikYenileme: false, durum: 'Pasif', telefon: '0212 555 0105', email: 'servis@jeneratorpro.com', adres: 'İstanbul/Kadıköy', aciklama: 'Jeneratörlerin aylık bakım ve test hizmetleri' },
    { id: 6, firma: 'HVAC Solutions', konu: 'İklimlendirme', baslangic: '2024-09-01', bitis: '2025-08-31', tutarAy: 8500, otomatikYenileme: true, durum: 'Aktif', telefon: '0212 555 0106', email: 'info@hvac.com.tr', adres: 'İstanbul/Şişli', aciklama: 'Merkezi ısıtma ve soğutma sistemleri bakım hizmetleri' },
    { id: 7, firma: 'Security Plus', konu: 'Güvenlik hizmeti', baslangic: '2024-01-15', bitis: '2025-01-14', tutarAy: 15000, otomatikYenileme: true, durum: 'Uyarı', telefon: '0212 555 0107', email: 'security@securityplus.com', adres: 'İstanbul/Beşiktaş', aciklama: '7/24 güvenlik personeli ve kamera izleme hizmetleri' },
    { id: 8, firma: 'Temizlik Hizmet', konu: 'Genel temizlik', baslangic: '2024-06-01', bitis: '2025-05-31', tutarAy: 5500, otomatikYenileme: true, durum: 'Aktif', telefon: '0212 555 0108', email: 'info@temizlik.com.tr', adres: 'İstanbul/Üsküdar', aciklama: 'Ortak alanların günlük temizlik ve hijyen hizmetleri' },
  ];

  // Filtreleme
  const filteredData = bakimSozlesmeData.filter(sozlesme => {
    const matchesSearch = sozlesme.firma.toLowerCase().includes(search.toLowerCase()) ||
                         sozlesme.konu.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || sozlesme.durum === durumFilter;
    const matchesFirma = !firmaFilter || sozlesme.firma === firmaFilter;
    return matchesSearch && matchesDurum && matchesFirma;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamSozlesme: bakimSozlesmeData.length,
    aktif: bakimSozlesmeData.filter(s => s.durum === 'Aktif').length,
    uyari: bakimSozlesmeData.filter(s => s.durum === 'Uyarı').length,
    pasif: bakimSozlesmeData.filter(s => s.durum === 'Pasif').length,
    toplamAylik: bakimSozlesmeData.reduce((acc, s) => acc + s.tutarAy, 0),
    otomatikYenileme: bakimSozlesmeData.filter(s => s.otomatikYenileme).length,
    ortalamaTutar: Math.round(bakimSozlesmeData.reduce((acc, s) => acc + s.tutarAy, 0) / bakimSozlesmeData.length),
    yaklasanBitis: bakimSozlesmeData.filter(s => {
      const bitisTarihi = new Date(s.bitis);
      const bugun = new Date();
      const gunFark = Math.ceil((bitisTarihi.getTime() - bugun.getTime()) / (1000 * 60 * 60 * 24));
      return gunFark <= 30 && gunFark > 0;
    }).length,
  };

  const durumlar = [...new Set(bakimSozlesmeData.map(s => s.durum))];
  const firmalar = [...new Set(bakimSozlesmeData.map(s => s.firma))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'firma', title: 'Firma' },
    { key: 'konu', title: 'Konu' },
    { key: 'donem', title: 'Dönem' },
    { key: 'tutarAy', title: 'Aylık' },
    { key: 'otomatikYenileme', title: 'Yenileme' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(sozlesme => ({
    ...sozlesme,
    firma: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
          <Building className="w-4 h-4 text-amber-400" />
        </div>
        <div>
          <div className="font-medium text-white">{sozlesme.firma}</div>
          <div className="text-xs text-gray-500">{sozlesme.adres}</div>
        </div>
      </div>
    ),
    konu: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{sozlesme.konu}</div>
        <div className="text-xs text-gray-500 mt-1">{sozlesme.aciklama}</div>
      </div>
    ),
    donem: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <div>
          <div className="text-sm text-white">{sozlesme.baslangic}</div>
          <div className="text-xs text-gray-500">{sozlesme.bitis}</div>
        </div>
      </div>
    ),
    tutarAy: (
      <div className="flex items-center gap-2">
        <DollarSign className="w-4 h-4 text-green-400" />
        <span className="text-green-400 font-medium">{sozlesme.tutarAy.toLocaleString('tr-TR')} ₺</span>
      </div>
    ),
    otomatikYenileme: (
      <Badge 
        variant={sozlesme.otomatikYenileme ? 'success' : 'warning'}
        className={
          sozlesme.otomatikYenileme ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {sozlesme.otomatikYenileme ? <RefreshCw className="w-3 h-3 mr-1" /> :
         <Clock className="w-3 h-3 mr-1" />}
        {sozlesme.otomatikYenileme ? 'Otomatik' : 'Manuel'}
      </Badge>
    ),
    durum: (
      <Badge 
        variant={
          sozlesme.durum === 'Aktif' ? 'success' :
          sozlesme.durum === 'Uyarı' ? 'warning' :
          'error'
        }
        className={
          sozlesme.durum === 'Aktif' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          sozlesme.durum === 'Uyarı' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-red-500/20 text-red-400 border-red-500/30'
        }
      >
        {sozlesme.durum === 'Aktif' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         sozlesme.durum === 'Uyarı' ? <AlertTriangle className="w-3 h-3 mr-1" /> :
         <AlertCircle className="w-3 h-3 mr-1" />}
        {sozlesme.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedSozlesme(sozlesme); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-green-400">
          <RefreshCw className="w-4 h-4" />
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
            <FileSignature className="w-6 h-6 text-amber-400" />
            Bakım Sözleşmeleri
          </h1>
          <p className="text-gray-400 mt-1">Bakım firmaları ve sözleşme yönetimi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Sözleşme
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <FileSignature className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.toplamSozlesme}</div>
              <div className="text-sm text-gray-400">Toplam Sözleşme</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm sözleşmeler</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.aktif}</div>
              <div className="text-sm text-gray-400">Aktif</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Devam edenler</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <BellRing className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.uyari}</div>
              <div className="text-sm text-gray-400">Yenileme/Uyarı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Yaklaşanlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{(stats.toplamAylik / 1000).toFixed(1)}K</div>
              <div className="text-sm text-gray-400">Aylık Toplam</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Toplam maliyet</div>
        </Card>
      </div>

      {/* Durum Dağılımı ve Maliyet Analizi */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Durum Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><ShieldCheck className="w-4 h-4" />Aktif</span>
                <span className="text-green-400">{stats.aktif} sözleşme</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.aktif / stats.toplamSozlesme) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><BellRing className="w-4 h-4" />Yenileme/Uyarı</span>
                <span className="text-amber-400">{stats.uyari} sözleşme</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" style={{ width: `${(stats.uyari / stats.toplamSozlesme) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><AlertCircle className="w-4 h-4" />Pasif</span>
                <span className="text-red-400">{stats.pasif} sözleşme</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-500 to-rose-500 rounded-full" style={{ width: `${(stats.pasif / stats.toplamSozlesme) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Maliyet Analizi" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Aylık Toplam Maliyet</div>
              <div className="text-2xl font-bold text-green-400">{stats.toplamAylik.toLocaleString('tr-TR')} ₺</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama Aylık Maliyet</div>
              <div className="text-xl font-bold text-blue-400">{stats.ortalamaTutar.toLocaleString('tr-TR')} ₺</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Otomatik Yenileme</div>
              <div className="text-lg font-bold text-amber-400">{stats.otomatikYenileme}/{stats.toplamSozlesme}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Yaklaşan Bitiş</div>
              <div className="text-lg font-bold text-red-400">{stats.yaklasanBitis} sözleşme</div>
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
              placeholder="Firma veya konu ara..."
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
              label="Firma"
              value={firmaFilter}
              onChange={(e) => setFirmaFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Firmalar' },
                ...firmalar.map(f => ({ value: f, label: f }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Sözleşme Detayı" size="md">
        {selectedSozlesme && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedSozlesme.firma}</h3>
                <p className="text-gray-400">{selectedSozlesme.konu}</p>
              </div>
              <Badge 
                variant={
                  selectedSozlesme.durum === 'Aktif' ? 'success' :
                  selectedSozlesme.durum === 'Uyarı' ? 'warning' :
                  'error'
                }
                className="px-3 py-1"
              >
                {selectedSozlesme.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Başlangıç Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedSozlesme.baslangic}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Bitiş Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedSozlesme.bitis}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Aylık Tutar</div>
                <div className="font-medium text-white mt-1">{selectedSozlesme.tutarAy.toLocaleString('tr-TR')} ₺</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Otomatik Yenileme</div>
                <div className="font-medium text-white mt-1">{selectedSozlesme.otomatikYenileme ? 'Evet' : 'Hayır'}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Telefon</div>
                <div className="font-medium text-white mt-1">{selectedSozlesme.telefon}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">E-posta</div>
                <div className="font-medium text-white mt-1">{selectedSozlesme.email}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Adres</div>
                <div className="font-medium text-white mt-1">{selectedSozlesme.adres}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedSozlesme.aciklama}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>PDF İndir</Button>
              <Button variant="primary" leftIcon={<RefreshCw className="w-4 h-4" />}>Yenile</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
