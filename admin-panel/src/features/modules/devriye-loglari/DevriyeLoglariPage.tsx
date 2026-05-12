import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Shield, MapPin, Clock, Users, CheckCircle, AlertTriangle, Activity, Camera, Route, QrCode, FileText, Navigation, AlertCircle } from 'lucide-react';

export default function DevriyeLoglariPage() {
  const [search, setSearch] = useState('');
  const [rotaFilter, setRotaFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDevriye, setSelectedDevriye] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const devriyeData = [
    { id: 1, personel: 'Murat Yıldız', rota: 'Tur-1', baslangic: '2025-05-12 08:05', bitis: '2025-05-12 08:42', kontrolNokta: 12, olay: 'Yok', durum: 'Tamamlandı', telefon: '0532 123 4567', email: 'murat.yildiz@site.com', pozisyon: 'Güvenlik Görevlisi', sure: 37, km: 2.8, aciklama: 'Sabah turu normal tamamlandı', qrKod: 'QR-001', nfcTag: 'NFC-001' },
    { id: 2, personel: 'Serkan Ak', rota: 'Tur-2', baslangic: '2025-05-11 23:10', bitis: '2025-05-11 23:48', kontrolNokta: 10, olay: 'Şüpheli paket (çözüldü)', durum: 'Uyarı', telefon: '0532 234 5678', email: 'serkan.ak@site.com', pozisyon: 'Güvenlik Görevlisi', sure: 38, km: 3.2, aciklama: 'Gece turunda şüpheli paket tespit edildi', qrKod: 'QR-002', nfcTag: 'NFC-002' },
    { id: 3, personel: 'Emre Koç', rota: 'Tur-1', baslangic: '2025-05-11 16:02', bitis: '2025-05-11 16:39', kontrolNokta: 12, olay: 'Yok', durum: 'Tamamlandı', telefon: '0532 345 6789', email: 'emre.koc@site.com', pozisyon: 'Güvenlik Amiri', sure: 37, km: 2.8, aciklama: 'Öğleden sonra turu tamamlandı', qrKod: 'QR-003', nfcTag: 'NFC-003' },
    { id: 4, personel: 'Ayşe Demir', rota: 'Tur-3', baslangic: '2025-05-12 07:30', bitis: '2025-05-12 08:15', kontrolNokta: 15, olay: 'Otopark kapısı açık', durum: 'Uyarı', telefon: '0532 456 7890', email: 'ayse.demir@site.com', pozisyon: 'Güvenlik Görevlisi', sure: 45, km: 3.5, aciklama: 'Otopark kapısı kontrol edildi', qrKod: 'QR-004', nfcTag: 'NFC-004' },
    { id: 5, personel: 'Ali Veli', rota: 'Tur-2', baslangic: '2025-05-11 20:00', bitis: '2025-05-11 20:35', kontrolNokta: 10, olay: 'Yok', durum: 'Tamamlandı', telefon: '0532 567 8901', email: 'ali.veli@site.com', pozisyon: 'Otopark Görevlisi', sure: 35, km: 3.2, aciklama: 'Akşam turu tamamlandı', qrKod: 'QR-005', nfcTag: 'NFC-005' },
    { id: 6, personel: 'Fatma Kaya', rota: 'Tur-1', baslangic: '2025-05-12 00:00', bitis: '2025-05-12 00:38', kontrolNokta: 12, olay: 'Yangın alarmı test', durum: 'Bilgi', telefon: '0532 678 9012', email: 'fatma.kaya@site.com', pozisyon: 'Güvenlik Görevlisi', sure: 38, km: 2.8, aciklama: 'Gece turu yangın alarmı test edildi', qrKod: 'QR-006', nfcTag: 'NFC-006' },
    { id: 7, personel: 'Hasan Ak', rota: 'Tur-3', baslangic: '2025-05-11 14:00', bitis: '2025-05-11 14:48', kontrolNokta: 15, olay: 'Havuz alanında kişi', durum: 'Uyarı', telefon: '0532 789 0123', email: 'hasan.ak@site.com', pozisyon: 'Güvenlik Görevlisi', sure: 48, km: 3.5, aciklama: 'Havuz alanında yetkisiz kişi tespit edildi', qrKod: 'QR-007', nfcTag: 'NFC-007' },
    { id: 8, personel: 'Zeynep Yılmaz', rota: 'Tur-2', baslangic: '2025-05-11 12:00', bitis: '2025-05-11 12:36', kontrolNokta: 10, olay: 'Yok', durum: 'Tamamlandı', telefon: '0532 890 1234', email: 'zeynep.yilmaz@site.com', pozisyon: 'Güvenlik Görevlisi', sure: 36, km: 3.2, aciklama: 'Öğle turu tamamlandı', qrKod: 'QR-008', nfcTag: 'NFC-008' },
  ];

  const filteredData = devriyeData.filter(devriye => {
    const matchesSearch = devriye.personel.toLowerCase().includes(search.toLowerCase()) ||
                         devriye.rota.toLowerCase().includes(search.toLowerCase());
    const matchesRota = !rotaFilter || devriye.rota === rotaFilter;
    const matchesDurum = !durumFilter || devriye.durum === durumFilter;
    return matchesSearch && matchesRota && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamTur: devriyeData.length,
    tamamlandi: devriyeData.filter(d => d.durum === 'Tamamlandı').length,
    uyari: devriyeData.filter(d => d.durum === 'Uyarı').length,
    bilgi: devriyeData.filter(d => d.durum === 'Bilgi').length,
    ortalamaNokta: Math.round(devriyeData.reduce((acc, d) => acc + d.kontrolNokta, 0) / devriyeData.length),
    toplamKM: devriyeData.reduce((acc, d) => acc + d.km, 0),
    ortalamaSure: Math.round(devriyeData.reduce((acc, d) => acc + d.sure, 0) / devriyeData.length),
    personelSayisi: [...new Set(devriyeData.map(d => d.personel))].length,
  };

  const rotalar = [...new Set(devriyeData.map(d => d.rota))];
  const durumlar = [...new Set(devriyeData.map(d => d.durum))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'zaman', title: 'Başlangıç — Bitiş' },
    { key: 'personel', title: 'Personel' },
    { key: 'rota', title: 'Rota' },
    { key: 'nokta', title: 'Kontrol Noktası' },
    { key: 'sure', title: 'Süre' },
    { key: 'olay', title: 'Olay' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(devriye => ({
    ...devriye,
    zaman: (
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4 text-gray-400" />
        <div>
          <div className="text-sm text-white">{devriye.baslangic}</div>
          <div className="text-xs text-gray-500">{devriye.bitis}</div>
        </div>
      </div>
    ),
    personel: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{devriye.personel}</div>
        <div className="text-xs text-gray-500">{devriye.pozisyon}</div>
        <div className="text-xs text-blue-400">{devriye.telefon}</div>
      </div>
    ),
    rota: (
      <div className="flex items-center gap-2">
        <Route className="w-4 h-4 text-gray-400" />
        <span className="text-white">{devriye.rota}</span>
      </div>
    ),
    nokta: (
      <div className="flex items-center gap-2">
        <MapPin className="w-4 h-4 text-gray-400" />
        <span className="text-white">{devriye.kontrolNokta}</span>
      </div>
    ),
    sure: (
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4 text-gray-400" />
        <div>
          <div className="text-sm text-white">{devriye.sure} dk</div>
          <div className="text-xs text-gray-500">{devriye.km} km</div>
        </div>
      </div>
    ),
    olay: (
      <div className="max-w-xs">
        <div className="text-sm text-white">{devriye.olay}</div>
        {devriye.olay !== 'Yok' && (
          <div className="text-xs text-gray-500 mt-1">{devriye.aciklama}</div>
        )}
      </div>
    ),
    durum: (
      <Badge 
        variant={
          devriye.durum === 'Tamamlandı' ? 'success' :
          devriye.durum === 'Uyarı' ? 'warning' :
          'default'
        }
        className={
          devriye.durum === 'Tamamlandı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          devriye.durum === 'Uyarı' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
      >
        {devriye.durum === 'Tamamlandı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         devriye.durum === 'Uyarı' ? <AlertTriangle className="w-3 h-3 mr-1" /> :
         <AlertCircle className="w-3 h-3 mr-1" />}
        {devriye.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedDevriye(devriye); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-green-400">
          <QrCode className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Shield className="w-6 h-6 text-green-400" />
            Devriye Logları
          </h1>
          <p className="text-gray-400 mt-1">QR / NFC kontrol noktası tur kayıtları</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Tur
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.toplamTur}</div>
              <div className="text-sm text-gray-400">Toplam Tur</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm kayıtlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.tamamlandi}</div>
              <div className="text-sm text-gray-400">Tamamlandı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Başarılı turlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.uyari}</div>
              <div className="text-sm text-gray-400">Uyarı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Özel durumlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.ortalamaNokta}</div>
              <div className="text-sm text-gray-400">Ort. Nokta</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Kontrol noktası</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Rota Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {rotalar.map(rota => {
              const rotaTurlari = devriyeData.filter(d => d.rota === rota);
              const rotaKM = rotaTurlari.reduce((acc, d) => acc + d.km, 0);
              const rotaSure = rotaTurlari.reduce((acc, d) => acc + d.sure, 0);
              
              return (
                <div key={rota}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400 flex items-center gap-2"><Route className="w-4 h-4" />{rota}</span>
                    <span className="text-blue-400">{rotaTurlari.length} tur</span>
                  </div>
                  <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(rotaTurlari.length / stats.toplamTur) * 100}%` }} />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>{(rotaKM / rotaTurlari.length).toFixed(1)} km ort.</span>
                    <span>{(rotaSure / rotaTurlari.length).toFixed(0)} dk ort.</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Tur Performansı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Toplam Mesafe</div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamKM.toFixed(1)} km</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama Tur Süresi</div>
              <div className="text-xl font-bold text-green-400">{stats.ortalamaSure} dakika</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Personel Çeşitliliği</div>
              <div className="text-xl font-bold text-purple-400">{stats.personelSayisi} personel</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">QR/NFC Kullanım</div>
              <div className="text-xl font-bold text-amber-400">{stats.toplamTur} kontrol</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Personel veya rota ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Rota"
              value={rotaFilter}
              onChange={(e) => setRotaFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Rotalar' },
                ...rotalar.map(r => ({ value: r, label: r }))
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Devriye Detayı" size="md">
        {selectedDevriye && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedDevriye.personel}</h3>
                <p className="text-gray-400">{selectedDevriye.pozisyon} - {selectedDevriye.rota}</p>
              </div>
              <Badge 
                variant={
                  selectedDevriye.durum === 'Tamamlandı' ? 'success' :
                  selectedDevriye.durum === 'Uyarı' ? 'warning' :
                  'default'
                }
                className="px-3 py-1"
              >
                {selectedDevriye.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Başlangıç</div>
                <div className="font-medium text-white mt-1">{selectedDevriye.baslangic}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Bitiş</div>
                <div className="font-medium text-white mt-1">{selectedDevriye.bitis}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Süre</div>
                <div className="font-medium text-white mt-1">{selectedDevriye.sure} dakika</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Mesafe</div>
                <div className="font-medium text-white mt-1">{selectedDevriye.km} km</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kontrol Noktası</div>
                <div className="font-medium text-white mt-1">{selectedDevriye.kontrolNokta} nokta</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Telefon</div>
                <div className="font-medium text-white mt-1">{selectedDevriye.telefon}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">QR Kod</div>
                <div className="font-medium text-white mt-1">{selectedDevriye.qrKod}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">NFC Tag</div>
                <div className="font-medium text-white mt-1">{selectedDevriye.nfcTag}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Olay</div>
              <div className="text-white">{selectedDevriye.olay}</div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedDevriye.aciklama}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="primary" leftIcon={<Navigation className="w-4 h-4" />}>Rota Göster</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
