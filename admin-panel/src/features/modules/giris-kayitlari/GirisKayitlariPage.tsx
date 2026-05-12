import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, DoorOpen, Users, Clock, CheckCircle, XCircle, AlertTriangle, Activity, CreditCard, Car, Fingerprint, FileText, Shield, User, MapPin, Timer } from 'lucide-react';

export default function GirisKayitlariPage() {
  const [search, setSearch] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [sonucFilter, setSonucFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedKayit, setSelectedKayit] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const girisData = [
    { id: 1, kimlik: 'Kart ****901', tip: 'Sakin', birim: 'A-101', kanal: 'Ana kapı', tarih: '2025-05-12 09:14', sonuc: 'Başarılı', sureSn: 1.2, personel: 'Ahmet Yılmaz', telefon: '0532 123 4567', aciklama: 'Normal giriş', kartNo: '1234567890123456', kartTipi: 'Proximity', resim: 'var', yetki: 'Tam', zilSesi: 'Evet', kameraKayit: 'Evet' },
    { id: 2, kimlik: 'Plaka 34 ABC 12', tip: 'Misafir', birim: '—', kanal: 'Otopark', tarih: '2025-05-12 08:58', sonuc: 'Başarılı', sureSn: 2.4, personel: 'Mehmet Kaya', telefon: '0532 234 5678', aciklama: 'Misafir araç girişi', plaka: '34ABC123', aracTipi: 'Otomobil', misafirAdi: 'Ali Demir', ziyaretAmaci: 'Ziyaret', kameraKayit: 'Evet' },
    { id: 3, kimlik: 'PIN denemesi', tip: 'Personel', birim: 'Teknik', kanal: 'Yan kapı', tarih: '2025-05-11 23:02', sonuc: 'Başarısız', sureSn: 0, personel: 'Veli Çelik', telefon: '0532 345 6789', aciklama: 'Yanlış PIN denemesi', pinDeneme: 3, kartNo: '9876543210987654', kartTipi: 'Mifare', engelleme: 'Evet', kameraKayit: 'Evet' },
    { id: 4, kimlik: 'Kart ****234', tip: 'Sakin', birim: 'B-205', kanal: 'Havuz kapısı', tarih: '2025-05-12 07:30', sonuc: 'Başarılı', sureSn: 1.5, personel: 'Ayşe Yılmaz', telefon: '0532 456 7890', aciklama: 'Sabah spor giriş', kartNo: '5678901234567890', kartTipi: 'Proximity', resim: 'var', yetki: 'Sınırlı', zilSesi: 'Hayır', kameraKayit: 'Evet' },
    { id: 5, kimlik: 'Plaka 06 XYZ 78', tip: 'Teslimat', birim: '—', kanal: 'Yük kapısı', tarih: '2025-05-11 14:15', sonuc: 'Başarılı', sureSn: 3.1, personel: 'Fatma Kaya', telefon: '0532 567 8901', aciklama: 'Teslimat aracı', plaka: '06XYZ789', aracTipi: 'Kamyonet', firma: 'Lojistik A.Ş.', teslimatTuru: 'Paket', kameraKayit: 'Evet' },
    { id: 6, kimlik: 'Yüz tanıma', tip: 'Personel', birim: 'Güvenlik', kanal: 'Personel girişi', tarih: '2025-05-12 08:00', sonuc: 'Başarılı', sureSn: 2.8, personel: 'Hasan Ak', telefon: '0532 678 9012', aciklama: 'Yüz tanıma ile giriş', yuzVerisi: 'Evet', dogruluk: '98%', kameraKayit: 'Evet' },
    { id: 7, kimlik: 'Kart ****567', tip: 'Misafir', birim: '—', kanal: 'Ana kapı', tarih: '2025-05-11 19:45', sonuc: 'Başarısız', sureSn: 0, personel: 'Zeynep Ak', telefon: '0532 789 0123', aciklama: 'Yetkisiz kart', kartNo: '3456789012345678', kartTipi: 'Proximity', engelleme: 'Evet', kameraKayit: 'Evet' },
    { id: 8, kimlik: 'Parmak izi', tip: 'Personel', birim: 'Mutfak', kanal: 'Personel girişi', tarih: '2025-05-12 06:30', sonuc: 'Başarılı', sureSn: 1.8, personel: 'Ali Demir', telefon: '0532 890 1234', aciklama: 'Parmak izi ile giriş', parmakIzi: 'Evet', dogruluk: '95%', kameraKayit: 'Evet' },
  ];

  const filteredData = girisData.filter(kayit => {
    const matchesSearch = kayit.kimlik.toLowerCase().includes(search.toLowerCase()) ||
                         kayit.kanal.toLowerCase().includes(search.toLowerCase());
    const matchesTip = !tipFilter || kayit.tip === tipFilter;
    const matchesSonuc = !sonucFilter || kayit.sonuc === sonucFilter;
    return matchesSearch && matchesTip && matchesSonuc;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamKayit: girisData.length,
    basarili: girisData.filter(k => k.sonuc === 'Başarılı').length,
    basarisiz: girisData.filter(k => k.sonuc === 'Başarısız').length,
    ortalamaSure: (girisData.reduce((acc, k) => acc + k.sureSn, 0) / girisData.length).toFixed(1),
    sakin: girisData.filter(k => k.tip === 'Sakin').length,
    misafir: girisData.filter(k => k.tip === 'Misafir').length,
    personel: girisData.filter(k => k.tip === 'Personel').length,
    teslimat: girisData.filter(k => k.tip === 'Teslimat').length,
  };

  const tipler = [...new Set(girisData.map(k => k.tip))];
  const sonuclar = [...new Set(girisData.map(k => k.sonuc))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'tarih', title: 'Zaman' },
    { key: 'kimlik', title: 'Kimlik' },
    { key: 'tip', title: 'Tip' },
    { key: 'birim', title: 'Birim' },
    { key: 'kanal', title: 'Kanal' },
    { key: 'sure', title: 'Süre' },
    { key: 'sonuc', title: 'Sonuç' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(kayit => ({
    ...kayit,
    tarih: (
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4 text-gray-400" />
        <span className="text-white">{kayit.tarih}</span>
      </div>
    ),
    kimlik: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{kayit.kimlik}</div>
        <div className="text-xs text-gray-500 mt-1">{kayit.aciklama}</div>
      </div>
    ),
    tip: (
      <Badge 
        variant={
          kayit.tip === 'Sakin' ? 'success' :
          kayit.tip === 'Personel' ? 'default' :
          kayit.tip === 'Misafir' ? 'warning' :
          'info'
        }
        className={
          kayit.tip === 'Sakin' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          kayit.tip === 'Personel' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
          kayit.tip === 'Misafir' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-purple-500/20 text-purple-400 border-purple-500/30'
        }
      >
        {kayit.tip === 'Sakin' ? <User className="w-3 h-3 mr-1" /> :
         kayit.tip === 'Personel' ? <Shield className="w-3 h-3 mr-1" /> :
         kayit.tip === 'Misafir' ? <Users className="w-3 h-3 mr-1" /> :
         <Car className="w-3 h-3 mr-1" />}
        {kayit.tip}
      </Badge>
    ),
    birim: (
      <div className="flex items-center gap-2">
        <MapPin className="w-4 h-4 text-gray-400" />
        <span className="text-white">{kayit.birim}</span>
      </div>
    ),
    kanal: (
      <div className="flex items-center gap-2">
        <DoorOpen className="w-4 h-4 text-gray-400" />
        <span className="text-white">{kayit.kanal}</span>
      </div>
    ),
    sure: (
      <div className="flex items-center gap-2">
        <Timer className="w-4 h-4 text-gray-400" />
        <span className={`font-medium ${
          kayit.sureSn > 2 ? 'text-amber-400' : 'text-white'
        }`}>
          {kayit.sureSn}s
        </span>
      </div>
    ),
    sonuc: (
      <Badge 
        variant={kayit.sonuc === 'Başarılı' ? 'success' : 'error'}
        className={
          kayit.sonuc === 'Başarılı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          'bg-red-500/20 text-red-400 border-red-500/30'
        }
      >
        {kayit.sonuc === 'Başarılı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         <XCircle className="w-3 h-3 mr-1" />}
        {kayit.sonuc}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedKayit(kayit); setIsModalOpen(true); }}>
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
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <DoorOpen className="w-6 h-6 text-blue-400" />
            Giriş Kayıtları
          </h1>
          <p className="text-gray-400 mt-1">Kart, plaka ve PIN ile geçiş olayları</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Manuel Kayıt
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <DoorOpen className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamKayit}</div>
              <div className="text-sm text-gray-400">Toplam Kayıt</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm girişler</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.basarili}</div>
              <div className="text-sm text-gray-400">Başarılı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İzin verilen</div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.basarisiz}</div>
              <div className="text-sm text-gray-400">Başarısız</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Reddedilen</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Timer className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.ortalamaSure}s</div>
              <div className="text-sm text-gray-400">Ort. Süre</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İşlem süresi</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Kişi Tipi Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><User className="w-4 h-4" />Sakin</span>
                <span className="text-green-400">{stats.sakin} giriş</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.sakin / stats.toplamKayit) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Shield className="w-4 h-4" />Personel</span>
                <span className="text-blue-400">{stats.personel} giriş</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.personel / stats.toplamKayit) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Users className="w-4 h-4" />Misafir</span>
                <span className="text-amber-400">{stats.misafir} giriş</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" style={{ width: `${(stats.misafir / stats.toplamKayit) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Car className="w-4 h-4" />Teslimat</span>
                <span className="text-purple-400">{stats.teslimat} giriş</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: `${(stats.teslimat / stats.toplamKayit) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Giriş Performansı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Başarı Oranı</div>
              <div className="text-2xl font-bold text-green-400">{((stats.basarili / stats.toplamKayit) * 100).toFixed(1)}%</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama İşlem Süresi</div>
              <div className="text-xl font-bold text-amber-400">{stats.ortalamaSure} saniye</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">En Aktif Kanal</div>
              <div className="text-xl font-bold text-blue-400">Ana kapı</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Güvenlik Seviyesi</div>
              <div className="text-xl font-bold text-purple-400">Yüksek</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Kimlik veya kanal ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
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
              label="Sonuç"
              value={sonucFilter}
              onChange={(e) => setSonucFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Sonuçlar' },
                ...sonuclar.map(s => ({ value: s, label: s }))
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Giriş Kayıt Detayı" size="md">
        {selectedKayit && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedKayit.kimlik}</h3>
                <p className="text-gray-400">{selectedKayit.tip} - {selectedKayit.kanal}</p>
              </div>
              <Badge 
                variant={selectedKayit.sonuc === 'Başarılı' ? 'success' : 'error'}
                className="px-3 py-1"
              >
                {selectedKayit.sonuc}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tarih</div>
                <div className="font-medium text-white mt-1">{selectedKayit.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">İşlem Süresi</div>
                <div className="font-medium text-white mt-1">{selectedKayit.sureSn} saniye</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Birim</div>
                <div className="font-medium text-white mt-1">{selectedKayit.birim}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Personel</div>
                <div className="font-medium text-white mt-1">{selectedKayit.personel}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Telefon</div>
                <div className="font-medium text-white mt-1">{selectedKayit.telefon}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kamera Kayıt</div>
                <div className="font-medium text-white mt-1">{selectedKayit.kameraKayit}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedKayit.aciklama}</div>
            </div>

            {selectedKayit.kartNo && (
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Kart Bilgileri</div>
                <div className="text-white">Kart No: {selectedKayit.kartNo}</div>
                <div className="text-white">Kart Tipi: {selectedKayit.kartTipi}</div>
                {selectedKayit.yetki && <div className="text-white">Yetki: {selectedKayit.yetki}</div>}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="primary" leftIcon={<Eye className="w-4 h-4" />}>Kamera Görüntüsü</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
