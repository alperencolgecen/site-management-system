import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Calendar, Clock, Users, CheckCircle, XCircle, AlertTriangle, Activity, FileText, User, Mail, Phone, MessageSquare, Send, UserCheck, UserX } from 'lucide-react';

export default function IzinTalepleriPage() {
  const [search, setSearch] = useState('');
  const [turFilter, setTurFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIzin, setSelectedIzin] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const izinData = [
    { id: 1, personel: 'Murat Yıldız', tur: 'Yıllık izin', baslangic: '2025-06-01', bitis: '2025-06-10', gun: 10, vekil: 'Serkan Ak', durum: 'Onay bekliyor', telefon: '0532 123 4567', email: 'murat.yildiz@site.com', departman: 'Güvenlik', pozisyon: 'Güvenlik Görevlisi', talepTarihi: '2025-05-10', onaylayan: '—', aciklama: 'Yıllık izin planı', belge: 'var', onayTarihi: '—', reddetmeSebebi: '—' },
    { id: 2, personel: 'Emre Koç', tur: 'Mazeret', baslangic: '2025-05-14', bitis: '2025-05-14', gun: 1, vekil: '—', durum: 'Onaylandı', telefon: '0532 234 5678', email: 'emre.koc@site.com', departman: 'Güvenlik', pozisyon: 'Güvenlik Amiri', talepTarihi: '2025-05-12', onaylayan: 'Ahmet Yılmaz', aciklama: 'Özel mazeret', belge: 'yok', onayTarihi: '2025-05-13', reddetmeSebebi: '—' },
    { id: 3, personel: 'Serkan Ak', tur: 'Sağlık', baslangic: '2025-04-02', bitis: '2025-04-05', gun: 4, vekil: 'Murat Yıldız', durum: 'Reddedildi', telefon: '0532 345 6789', email: 'serkan.ak@site.com', departman: 'Güvenlik', pozisyon: 'Güvenlik Görevlisi', talepTarihi: '2025-03-25', onaylayan: 'Ahmet Yılmaz', aciklama: 'Sağlık sorunları', belge: 'var', onayTarihi: '2025-03-26', reddetmeSebebi: 'Yetersiz belge' },
    { id: 4, personel: 'Ayşe Demir', tur: 'Yıllık izin', baslangic: '2025-07-15', bitis: '2025-07-25', gun: 10, vekil: 'Fatma Kaya', durum: 'Onay bekliyor', telefon: '0532 456 7890', email: 'ayse.demir@site.com', departman: 'Resepsiyon', pozisyon: 'Resepsiyonist', talepTarihi: '2025-05-11', onaylayan: '—', aciklama: 'Yaz tatili', belge: 'yok', onayTarihi: '—', reddetmeSebebi: '—' },
    { id: 5, personel: 'Ali Veli', tur: 'Evlilik', baslangic: '2025-05-20', bitis: '2025-05-24', gun: 5, vekil: 'Hasan Ak', durum: 'Onaylandı', telefon: '0532 567 8901', email: 'ali.veli@site.com', departman: 'Otopark', pozisyon: 'Otopark Görevlisi', talepTarihi: '2025-05-08', onaylayan: 'Mehmet Kaya', aciklama: 'Evlilik izni', belge: 'var', onayTarihi: '2025-05-09', reddetmeSebebi: '—' },
    { id: 6, personel: 'Fatma Kaya', tur: 'Doğum', baslangic: '2025-06-10', bitis: '2025-07-10', gun: 30, vekil: 'Zeynep Ak', durum: 'Onay bekliyor', telefon: '0532 678 9012', email: 'fatma.kaya@site.com', departman: 'Mutfak', pozisyon: 'Aşçı', talepTarihi: '2025-05-12', onaylayan: '—', aciklama: 'Doğum izni', belge: 'var', onayTarihi: '—', reddetmeSebebi: '—' },
    { id: 7, personel: 'Hasan Ak', tur: 'Mazeret', baslangic: '2025-05-15', bitis: '2025-05-15', gun: 1, vekil: '—', durum: 'Onaylandı', telefon: '0532 789 0123', email: 'hasan.ak@site.com', departman: 'Güvenlik', pozisyon: 'Güvenlik Görevlisi', talepTarihi: '2025-05-13', onaylayan: 'Veli Çelik', aciklama: 'Acil durum', belge: 'yok', onayTarihi: '2025-05-14', reddetmeSebebi: '—' },
    { id: 8, personel: 'Zeynep Ak', tur: 'Yıllık izin', baslangic: '2025-08-01', bitis: '2025-08-15', gun: 15, vekil: 'Ayşe Demir', durum: 'Onay bekliyor', telefon: '0532 890 1234', email: 'zeynep.ak@site.com', departman: 'Mutfak', pozisyon: 'Mutfak Görevlisi', talepTarihi: '2025-05-11', onaylayan: '—', aciklama: 'Yıllık tatil', belge: 'yok', onayTarihi: '—', reddetmeSebebi: '—' },
  ];

  const filteredData = izinData.filter(izin => {
    const matchesSearch = izin.personel.toLowerCase().includes(search.toLowerCase()) ||
                         izin.tur.toLowerCase().includes(search.toLowerCase());
    const matchesTur = !turFilter || izin.tur === turFilter;
    const matchesDurum = !durumFilter || izin.durum === durumFilter;
    return matchesSearch && matchesTur && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamTalep: izinData.length,
    onayBekliyor: izinData.filter(i => i.durum === 'Onay bekliyor').length,
    onaylandi: izinData.filter(i => i.durum === 'Onaylandı').length,
    reddedildi: izinData.filter(i => i.durum === 'Reddedildi').length,
    toplamGun: izinData.reduce((acc, i) => acc + i.gun, 0),
    ortalamaGun: Math.round(izinData.reduce((acc, i) => acc + i.gun, 0) / izinData.length),
    yillikIzin: izinData.filter(i => i.tur === 'Yıllık izin').length,
    mazeretIzin: izinData.filter(i => i.tur === 'Mazeret').length,
  };

  const turler = [...new Set(izinData.map(i => i.tur))];
  const durumlar = [...new Set(izinData.map(i => i.durum))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'personel', title: 'Personel' },
    { key: 'tur', title: 'İzin Türü' },
    { key: 'donem', title: 'Dönem' },
    { key: 'gun', title: 'Gün' },
    { key: 'vekil', title: 'Vekil' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(izin => ({
    ...izin,
    personel: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{izin.personel}</div>
        <div className="text-xs text-gray-500">{izin.pozisyon}</div>
        <div className="text-xs text-blue-400">{izin.departman}</div>
      </div>
    ),
    tur: (
      <Badge 
        variant={
          izin.tur === 'Yıllık izin' ? 'success' :
          izin.tur === 'Mazeret' ? 'warning' :
          izin.tur === 'Sağlık' ? 'error' :
          'info'
        }
        className={
          izin.tur === 'Yıllık izin' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          izin.tur === 'Mazeret' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          izin.tur === 'Sağlık' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          'bg-purple-500/20 text-purple-400 border-purple-500/30'
        }
      >
        {izin.tur === 'Yıllık izin' ? <Calendar className="w-3 h-3 mr-1" /> :
         izin.tur === 'Mazeret' ? <AlertTriangle className="w-3 h-3 mr-1" /> :
         izin.tur === 'Sağlık' ? <Activity className="w-3 h-3 mr-1" /> :
         <User className="w-3 h-3 mr-1" />}
        {izin.tur}
      </Badge>
    ),
    donem: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <div>
          <div className="text-sm text-white">{izin.baslangic}</div>
          <div className="text-xs text-gray-500">{izin.bitis}</div>
        </div>
      </div>
    ),
    gun: (
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4 text-gray-400" />
        <span className="text-white font-medium">{izin.gun} gün</span>
      </div>
    ),
    vekil: (
      <div className="flex items-center gap-2">
        <User className="w-4 h-4 text-gray-400" />
        <span className="text-white">{izin.vekil}</span>
      </div>
    ),
    durum: (
      <Badge 
        variant={
          izin.durum === 'Onaylandı' ? 'success' :
          izin.durum === 'Reddedildi' ? 'error' :
          'warning'
        }
        className={
          izin.durum === 'Onaylandı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          izin.durum === 'Reddedildi' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {izin.durum === 'Onaylandı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         izin.durum === 'Reddedildi' ? <XCircle className="w-3 h-3 mr-1" /> :
         <AlertTriangle className="w-3 h-3 mr-1" />}
        {izin.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedIzin(izin); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        {izin.durum === 'Onay bekliyor' && (
          <>
            <Button variant="ghost" size="sm" className="text-green-400">
              <UserCheck className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-red-400">
              <UserX className="w-4 h-4" />
            </Button>
          </>
        )}
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Calendar className="w-6 h-6 text-amber-400" />
            İzin Talepleri
          </h1>
          <p className="text-gray-400 mt-1">Personel izin başvuruları ve onay akışı</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Talep Oluştur
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.toplamTalep}</div>
              <div className="text-sm text-gray-400">Toplam Talep</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm başvurular</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.onayBekliyor}</div>
              <div className="text-sm text-gray-400">Bekleyen</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Onay bekleyenler</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.onaylandi}</div>
              <div className="text-sm text-gray-400">Onaylı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Onaylananlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamGun}</div>
              <div className="text-sm text-gray-400">Toplam Gün</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İzin günleri</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="İzin Türü Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Calendar className="w-4 h-4" />Yıllık İzin</span>
                <span className="text-green-400">{stats.yillikIzin} talep</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.yillikIzin / stats.toplamTalep) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><AlertTriangle className="w-4 h-4" />Mazeret</span>
                <span className="text-amber-400">{stats.mazeretIzin} talep</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" style={{ width: `${(stats.mazeretIzin / stats.toplamTalep) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="İzin İstatistikleri" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama İzin Süresi</div>
              <div className="text-2xl font-bold text-blue-400">{stats.ortalamaGun} gün</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Onay Oranı</div>
              <div className="text-xl font-bold text-green-400">{((stats.onaylandi / stats.toplamTalep) * 100).toFixed(1)}%</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Red Oranı</div>
              <div className="text-xl font-bold text-red-400">{((stats.reddedildi / stats.toplamTalep) * 100).toFixed(1)}%</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Bekleme Oranı</div>
              <div className="text-xl font-bold text-amber-400">{((stats.onayBekliyor / stats.toplamTalep) * 100).toFixed(1)}%</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Personel veya izin türü ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Tür"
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="İzin Talep Detayı" size="md">
        {selectedIzin && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedIzin.personel}</h3>
                <p className="text-gray-400">{selectedIzin.pozisyon} - {selectedIzin.departman}</p>
              </div>
              <Badge 
                variant={
                  selectedIzin.durum === 'Onaylandı' ? 'success' :
                  selectedIzin.durum === 'Reddedildi' ? 'error' :
                  'warning'
                }
                className="px-3 py-1"
              >
                {selectedIzin.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">İzin Türü</div>
                <div className="font-medium text-white mt-1">{selectedIzin.tur}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">İzin Süresi</div>
                <div className="font-medium text-white mt-1">{selectedIzin.gun} gün</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Başlangıç</div>
                <div className="font-medium text-white mt-1">{selectedIzin.baslangic}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Bitiş</div>
                <div className="font-medium text-white mt-1">{selectedIzin.bitis}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Telefon</div>
                <div className="font-medium text-white mt-1">{selectedIzin.telefon}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">E-posta</div>
                <div className="font-medium text-white mt-1">{selectedIzin.email}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Talep Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedIzin.talepTarihi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Vekil</div>
                <div className="font-medium text-white mt-1">{selectedIzin.vekil}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedIzin.aciklama}</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Belge Durumu</div>
                <div className="text-white">{selectedIzin.belge}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Onaylayan</div>
                <div className="text-white">{selectedIzin.onaylayan}</div>
              </div>
            </div>

            {selectedIzin.onayTarihi !== '—' && (
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Onay Tarihi</div>
                <div className="text-white">{selectedIzin.onayTarihi}</div>
              </div>
            )}

            {selectedIzin.reddetmeSebebi !== '—' && (
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Reddetme Sebebi</div>
                <div className="text-white">{selectedIzin.reddetmeSebebi}</div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="secondary" leftIcon={<MessageSquare className="w-4 h-4" />}>Mesaj Gönder</Button>
              {selectedIzin.durum === 'Onay bekliyor' && (
                <>
                  <Button variant="success" leftIcon={<UserCheck className="w-4 h-4" />}>Onayla</Button>
                  <Button variant="error" leftIcon={<UserX className="w-4 h-4" />}>Reddet</Button>
                </>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
