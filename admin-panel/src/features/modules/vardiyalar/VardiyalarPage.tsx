import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Clock, Users, Calendar, MapPin, CheckCircle, AlertCircle, Activity, Shield, Camera, UserCheck, FileText, Timer } from 'lucide-react';

export default function VardiyalarPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [bolgeFilter, setBolgeFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVardiya, setSelectedVardiya] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const vardiyaData = [
    { id: 1, personel: 'Murat Yıldız', tarih: '2025-05-12', baslangic: '08:00', bitis: '16:00', bolge: 'Ana giriş + A blok', durum: 'Devam ediyor', telefon: '0532 123 4567', email: 'murat.yildiz@site.com', pozisyon: 'Güvenlik Görevlisi', notlar: 'Sabah vardiyası normal başladı', acilDurum: 'Yok', girisSaati: '07:55', cikisSaati: '-', toplamSaat: 7 },
    { id: 2, personel: 'Serkan Ak', tarih: '2025-05-11', baslangic: '16:00', bitis: '00:00', bolge: 'Devriye turu', durum: 'Tamamlandı', telefon: '0532 234 5678', email: 'serkan.ak@site.com', pozisyon: 'Güvenlik Görevlisi', notlar: 'Akşam devriyesi tamamlandı', acilDurum: 'Yok', girisSaati: '15:58', cikisSaati: '00:05', toplamSaat: 8 },
    { id: 3, personel: 'Emre Koç', tarih: '2025-05-11', baslangic: '00:00', bitis: '08:00', bolge: 'Kamera izleme', durum: 'Tamamlandı', telefon: '0532 345 6789', email: 'emre.koc@site.com', pozisyon: 'Güvenlik Amiri', notlar: 'Gece vardiyası sorunsuz geçti', acilDurum: 'Yok', girisSaati: '23:58', cikisSaati: '08:02', toplamSaat: 8 },
    { id: 4, personel: 'Ayşe Demir', tarih: '2025-05-12', baslangic: '08:00', bitis: '16:00', bolge: 'Resepsiyon', durum: 'Devam ediyor', telefon: '0532 456 7890', email: 'ayse.demir@site.com', pozisyon: 'Resepsiyonist', notlar: 'Sabah resepsiyonu aktif', acilDurum: 'Yok', girisSaati: '07:52', cikisSaati: '-', toplamSaat: 7 },
    { id: 5, personel: 'Ali Veli', tarih: '2025-05-11', baslangic: '16:00', bitis: '00:00', bolge: 'Otopark', durum: 'Tamamlandı', telefon: '0532 567 8901', email: 'ali.veli@site.com', pozisyon: 'Otopark Görevlisi', notlar: 'Otopark kontrolü tamamlandı', acilDurum: 'Yok', girisSaati: '15:55', cikisSaati: '00:03', toplamSaat: 8 },
    { id: 6, personel: 'Fatma Kaya', tarih: '2025-05-12', baslangic: '00:00', bitis: '08:00', bolge: 'Genel Devriye', durum: 'Tamamlandı', telefon: '0532 678 9012', email: 'fatma.kaya@site.com', pozisyon: 'Güvenlik Görevlisi', notlar: 'Gece devriyesi tamamlandı', acilDurum: 'Yok', girisSaati: '23:56', cikisSaati: '08:01', toplamSaat: 8 },
    { id: 7, personel: 'Hasan Ak', tarih: '2025-05-12', baslangic: '16:00', bitis: '00:00', bolge: 'B Blok + Havuz', durum: 'Planlandı', telefon: '0532 789 0123', email: 'hasan.ak@site.com', pozisyon: 'Güvenlik Görevlisi', notlar: 'Akşam vardiyası planlandı', acilDurum: 'Yok', girisSaati: '-', cikisSaati: '-', toplamSaat: 0 },
    { id: 8, personel: 'Zeynep Yılmaz', tarih: '2025-05-13', baslangic: '08:00', bitis: '16:00', bolge: 'C Blok + Spor Salonu', durum: 'Planlandı', telefon: '0532 890 1234', email: 'zeynep.yilmaz@site.com', pozisyon: 'Güvenlik Görevlisi', notlar: 'Yarın sabah vardiyası', acilDurum: 'Yok', girisSaati: '-', cikisSaati: '-', toplamSaat: 0 },
  ];

  const filteredData = vardiyaData.filter(vardiya => {
    const matchesSearch = vardiya.personel.toLowerCase().includes(search.toLowerCase()) ||
                         vardiya.bolge.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || vardiya.durum === durumFilter;
    const matchesBolge = !bolgeFilter || vardiya.bolge === bolgeFilter;
    return matchesSearch && matchesDurum && matchesBolge;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamVardiya: vardiyaData.length,
    aktif: vardiyaData.filter(v => v.durum === 'Devam ediyor').length,
    tamamlandi: vardiyaData.filter(v => v.durum === 'Tamamlandı').length,
    planlandi: vardiyaData.filter(v => v.durum === 'Planlandı').length,
    personelSayisi: [...new Set(vardiyaData.map(v => v.personel))].length,
    toplamSaat: vardiyaData.reduce((acc, v) => acc + v.toplamSaat, 0),
    ortalamaSaat: Math.round(vardiyaData.reduce((acc, v) => acc + v.toplamSaat, 0) / vardiyaData.filter(v => v.toplamSaat > 0).length),
    bolgeSayisi: [...new Set(vardiyaData.map(v => v.bolge))].length,
  };

  const durumlar = [...new Set(vardiyaData.map(v => v.durum))];
  const bolgeler = [...new Set(vardiyaData.map(v => v.bolge))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'personel', title: 'Personel' },
    { key: 'saat', title: 'Saat Aralığı' },
    { key: 'bolge', title: 'Bölge' },
    { key: 'pozisyon', title: 'Pozisyon' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(vardiya => ({
    ...vardiya,
    tarih: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <span className="text-white">{vardiya.tarih}</span>
      </div>
    ),
    personel: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{vardiya.personel}</div>
        <div className="text-xs text-gray-500">{vardiya.pozisyon}</div>
        <div className="text-xs text-blue-400">{vardiya.telefon}</div>
      </div>
    ),
    saat: (
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4 text-gray-400" />
        <div>
          <div className="text-sm text-white">{vardiya.baslangic} - {vardiya.bitis}</div>
          <div className="text-xs text-gray-500">{vardiya.toplamSaat} saat</div>
        </div>
      </div>
    ),
    bolge: (
      <div className="flex items-center gap-2">
        <MapPin className="w-4 h-4 text-gray-400" />
        <span className="text-white">{vardiya.bolge}</span>
      </div>
    ),
    pozisyon: (
      <div className="flex items-center gap-2">
        <UserCheck className="w-4 h-4 text-gray-400" />
        <span className="text-white">{vardiya.pozisyon}</span>
      </div>
    ),
    durum: (
      <Badge 
        variant={
          vardiya.durum === 'Devam ediyor' ? 'warning' :
          vardiya.durum === 'Tamamlandı' ? 'success' :
          'default'
        }
        className={
          vardiya.durum === 'Devam ediyor' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          vardiya.durum === 'Tamamlandı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
      >
        {vardiya.durum === 'Devam ediyor' ? <Activity className="w-3 h-3 mr-1" /> :
         vardiya.durum === 'Tamamlandı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         <Calendar className="w-3 h-3 mr-1" />}
        {vardiya.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedVardiya(vardiya); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-green-400">
          <Timer className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Clock className="w-6 h-6 text-purple-400" />
            Vardiyalar
          </h1>
          <p className="text-gray-400 mt-1">Güvenlik ve resepsiyon vardiya planı</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Vardiya Ata
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">{stats.toplamVardiya}</div>
              <div className="text-sm text-gray-400">Toplam Vardiya</div>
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
              <div className="text-2xl font-bold text-amber-400">{stats.aktif}</div>
              <div className="text-sm text-gray-400">Aktif</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Devam edenler</div>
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
          <div className="text-xs text-gray-500">Biten vardiyalar</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.personelSayisi}</div>
              <div className="text-sm text-gray-400">Personel</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Aktif görevliler</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Durum Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Activity className="w-4 h-4" />Devam Eden</span>
                <span className="text-amber-400">{stats.aktif} vardiya</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" style={{ width: `${(stats.aktif / stats.toplamVardiya) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><CheckCircle className="w-4 h-4" />Tamamlandı</span>
                <span className="text-green-400">{stats.tamamlandi} vardiya</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.tamamlandi / stats.toplamVardiya) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Calendar className="w-4 h-4" />Planlandı</span>
                <span className="text-blue-400">{stats.planlandi} vardiya</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.planlandi / stats.toplamVardiya) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Vardiya İstatistikleri" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Toplam Çalışma Saati</div>
              <div className="text-2xl font-bold text-purple-400">{stats.toplamSaat} saat</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama Vardiya Süresi</div>
              <div className="text-xl font-bold text-blue-400">{stats.ortalamaSaat} saat</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Bölge Sayısı</div>
              <div className="text-xl font-bold text-green-400">{stats.bolgeSayisi} bölge</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Personel Çeşitliliği</div>
              <div className="text-xl font-bold text-amber-400">{stats.personelSayisi} personel</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Personel veya bölge ara..."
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
              label="Bölge"
              value={bolgeFilter}
              onChange={(e) => setBolgeFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Bölgeler' },
                ...bolgeler.map(b => ({ value: b, label: b }))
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Vardiya Detayı" size="md">
        {selectedVardiya && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedVardiya.personel}</h3>
                <p className="text-gray-400">{selectedVardiya.pozisyon}</p>
              </div>
              <Badge 
                variant={
                  selectedVardiya.durum === 'Devam ediyor' ? 'warning' :
                  selectedVardiya.durum === 'Tamamlandı' ? 'success' :
                  'default'
                }
                className="px-3 py-1"
              >
                {selectedVardiya.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tarih</div>
                <div className="font-medium text-white mt-1">{selectedVardiya.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Saat Aralığı</div>
                <div className="font-medium text-white mt-1">{selectedVardiya.baslangic} - {selectedVardiya.bitis}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Bölge</div>
                <div className="font-medium text-white mt-1">{selectedVardiya.bolge}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Telefon</div>
                <div className="font-medium text-white mt-1">{selectedVardiya.telefon}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Giriş Saati</div>
                <div className="font-medium text-white mt-1">{selectedVardiya.girisSaati}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Çıkış Saati</div>
                <div className="font-medium text-white mt-1">{selectedVardiya.cikisSaati}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Toplam Saat</div>
                <div className="font-medium text-white mt-1">{selectedVardiya.toplamSaat} saat</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Acil Durum</div>
                <div className="font-medium text-white mt-1">{selectedVardiya.acilDurum}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedVardiya.notlar}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="primary" leftIcon={<Timer className="w-4 h-4" />}>Zaman Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
