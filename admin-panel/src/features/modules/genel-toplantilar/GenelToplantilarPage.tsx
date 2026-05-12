import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, UsersRound, Calendar, CheckCircle, UserPlus, MapPin, Clock, Target, FileText, Video, Users, AlertTriangle, Activity, Send, PlayCircle, PauseCircle, Mic, MessageSquare, Star, TrendingUp } from 'lucide-react';

export default function GenelToplantilarPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedToplanti, setSelectedToplanti] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const toplantiData = [
    { id: 1, konu: '2025 yılı bütçe oturumu', tarih: '2025-06-14 18:00', yer: 'Site sosyal tesis', katilimHedefi: 120, kayitliKatilim: 78, durum: 'Planlı', organizator: 'Ahmet Yılmaz', aciklama: 'Yıllık bütçe görüşmeleri', sure: '120 dakika', tip: 'Yüz yüze', katilimOrani: 65, notlar: 'Mali raporlar hazırlanacak', videoLink: 'yok', belge: 'var' },
    { id: 2, konu: 'Kapıcı sözleşmesi uzatma', tarih: '2025-04-02 19:00', yer: 'Çevrim içi', katilimHedefi: 200, kayitliKatilim: 164, durum: 'Tamamlandı', organizator: 'Mehmet Kaya', aciklama: 'Kapıcı sözleşmesi yenileme', sure: '90 dakika', tip: 'Online', katilimOrani: 82, notlar: 'Sözleşme imzalandı', videoLink: 'var', belge: 'var' },
    { id: 3, konu: 'Asansör yenileme ihalesi', tarih: '2025-03-10 18:30', yer: 'Konferans salonu', katilimHedefi: 90, kayitliKatilim: 82, durum: 'Tamamlandı', organizator: 'Veli Çelik', aciklama: 'Asansör bakım ve yenileme', sure: '150 dakika', tip: 'Hibrit', katilimOrani: 91, notlar: 'İhale sonuçlandı', videoLink: 'var', belge: 'var' },
    { id: 4, konu: 'Yaz etkinlikleri planlaması', tarih: '2025-05-20 17:00', yer: 'Site sosyal tesis', katilimHedefi: 100, kayitliKatilim: 45, durum: 'Planlı', organizator: 'Ayşe Demir', aciklama: 'Yaz aktiviteleri organizasyonu', sure: '60 dakika', tip: 'Yüz yüze', katilimOrani: 45, notlar: 'Etkinlik takvimi belirlenecek', videoLink: 'yok', belge: 'yok' },
    { id: 5, konu: 'Güvenlik önlemleri değerlendirmesi', tarih: '2025-04-15 19:30', yer: 'Çevrim içi', katilimHedefi: 150, kayitliKatilim: 128, durum: 'Tamamlandı', organizator: 'Fatma Kaya', aciklama: 'Güvenlik sistemi güncellemesi', sure: '75 dakika', tip: 'Online', katilimOrani: 85, notlar: 'Yeni güvenlik sistemleri kurulacak', videoLink: 'var', belge: 'var' },
    { id: 6, konu: 'Otopark yönetimi toplantısı', tarih: '2025-02-28 18:00', yer: 'Konferans salonu', katilimHedefi: 80, kayitliKatilim: 67, durum: 'Tamamlandı', organizator: 'Hasan Ak', aciklama: 'Otopark kuralları revizyonu', sure: '90 dakika', tip: 'Yüz yüze', katilimOrani: 84, notlar: 'Yeni kurallar kabul edildi', videoLink: 'var', belge: 'var' },
    { id: 7, konu: 'Temizlik hizmetleri değerlendirmesi', tarih: '2025-01-12 17:30', yer: 'Site sosyal tesis', katilimHedefi: 110, kayitliKatilim: 98, durum: 'Tamamlandı', organizator: 'Zeynep Ak', aciklama: 'Temizlik kalite kontrol', sure: '105 dakika', tip: 'Yüz yüze', katilimOrani: 89, notlar: 'Yeni temizlik firması seçildi', videoLink: 'var', belge: 'var' },
    { id: 8, konu: 'Yeni yıl kutlaması planlaması', tarih: '2025-12-15 18:00', yer: 'Site sosyal tesis', katilimHedefi: 200, kayitliKatilim: 156, durum: 'Tamamlandı', organizator: 'Ali Demir', aciklama: 'Yeni yıl etkinliği organizasyonu', sure: '60 dakika', tip: 'Yüz yüze', katilimOrani: 78, notlar: 'Etkinlik başarıyla yapıldı', videoLink: 'var', belge: 'var' },
  ];

  const filteredData = toplantiData.filter(toplanti => {
    const matchesSearch = toplanti.konu.toLowerCase().includes(search.toLowerCase()) ||
                         toplanti.yer.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || toplanti.durum === durumFilter;
    return matchesSearch && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamToplanti: toplantiData.length,
    planli: toplantiData.filter(t => t.durum === 'Planlı').length,
    tamamlandi: toplantiData.filter(t => t.durum === 'Tamamlandı').length,
    toplamKatilim: toplantiData.reduce((acc, t) => acc + t.kayitliKatilim, 0),
    ortalamaKatilim: Math.round(toplantiData.reduce((acc, t) => acc + t.katilimOrani, 0) / toplantiData.length),
    onlineToplanti: toplantiData.filter(t => t.tip === 'Online').length,
    yuzYuzeToplanti: toplantiData.filter(t => t.tip === 'Yüz yüze').length,
    hibritToplanti: toplantiData.filter(t => t.tip === 'Hibrit').length,
  };

  const durumlar = [...new Set(toplantiData.map(t => t.durum))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'konu', title: 'Konu' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'yer', title: 'Yer' },
    { key: 'katilim', title: 'Katılım' },
    { key: 'organizator', title: 'Organizatör' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(toplanti => ({
    ...toplanti,
    konu: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{toplanti.konu}</div>
        <div className="text-xs text-gray-500 mt-1">{toplanti.aciklama}</div>
        <div className="text-xs text-blue-400 mt-1">{toplanti.sure}</div>
      </div>
    ),
    tarih: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <div>
          <div className="text-sm text-white">{toplanti.tarih.split(' ')[0]}</div>
          <div className="text-xs text-gray-500">{toplanti.tarih.split(' ')[1]}</div>
        </div>
      </div>
    ),
    yer: (
      <div className="flex items-center gap-2">
        {toplanti.tip === 'Online' ? <Video className="w-4 h-4 text-gray-400" /> :
         toplanti.tip === 'Hibrit' ? <Users className="w-4 h-4 text-gray-400" /> :
         <MapPin className="w-4 h-4 text-gray-400" />}
        <span className="text-white">{toplanti.yer}</span>
      </div>
    ),
    katilim: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-gray-400" />
          <span className="text-white font-medium">{toplanti.kayitliKatilim}</span>
          <span className="text-gray-500">/</span>
          <span className="text-gray-400">{toplanti.katilimHedefi}</span>
        </div>
        <div className="text-xs text-emerald-400 mt-1">%{toplanti.katilimOrani}</div>
      </div>
    ),
    organizator: (
      <div className="flex items-center gap-2">
        <UserPlus className="w-4 h-4 text-gray-400" />
        <span className="text-white">{toplanti.organizator}</span>
      </div>
    ),
    durum: (
      <Badge 
        variant={toplanti.durum === 'Planlı' ? 'warning' : 'success'}
        className={
          toplanti.durum === 'Planlı' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-green-500/20 text-green-400 border-green-500/30'
        }
      >
        {toplanti.durum === 'Planlı' ? <Calendar className="w-3 h-3 mr-1" /> :
         <CheckCircle className="w-3 h-3 mr-1" />}
        {toplanti.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedToplanti(toplanti); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <FileText className="w-4 h-4" />
        </Button>
        {toplanti.videoLink === 'var' && (
          <Button variant="ghost" size="sm" className="text-red-400">
            <Video className="w-4 h-4" />
          </Button>
        )}
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <UsersRound className="w-6 h-6 text-teal-400" />
            Genel Toplantılar
          </h1>
          <p className="text-gray-400 mt-1">Katılım hedefi / kayıtlı oranı aynı kartta düşünülsün diye yan yana.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Toplantı Planla
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-teal-600/20 to-cyan-600/20 border-teal-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center">
              <UsersRound className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-teal-400">{stats.toplamToplanti}</div>
              <div className="text-sm text-gray-400">Toplam Toplantı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm toplantılar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.planli}</div>
              <div className="text-sm text-gray-400">Planlı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Gelecek toplantılar</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.tamamlandi}</div>
              <div className="text-sm text-gray-400">Tamamlanan</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Gerçekleşen toplantılar</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamKatilim}</div>
              <div className="text-sm text-gray-400">Kayıtlı Katılım</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm katılımcılar</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Toplantı Tipi Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><MapPin className="w-4 h-4" />Yüz Yüze</span>
                <span className="text-teal-400">{stats.yuzYuzeToplanti} toplantı</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full" style={{ width: `${(stats.yuzYuzeToplanti / stats.toplamToplanti) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Video className="w-4 h-4" />Online</span>
                <span className="text-blue-400">{stats.onlineToplanti} toplantı</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.onlineToplanti / stats.toplamToplanti) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Users className="w-4 h-4" />Hibrit</span>
                <span className="text-purple-400">{stats.hibritToplanti} toplantı</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: `${(stats.hibritToplanti / stats.toplamToplanti) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Toplantı Performansı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama Katılım</div>
              <div className="text-2xl font-bold text-teal-400">%{stats.ortalamaKatilim}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Toplam Katılım</div>
              <div className="text-xl font-bold text-blue-400">{stats.toplamKatilim} kişi</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Tamamlanma Oranı</div>
              <div className="text-xl font-bold text-green-400">{((stats.tamamlandi / stats.toplamToplanti) * 100).toFixed(1)}%</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Aktif Organizatör</div>
              <div className="text-xl font-bold text-purple-400">{[...new Set(toplantiData.map(t => t.organizator))].length} kişi</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Konu veya yer ara..."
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Toplantı Detayı" size="md">
        {selectedToplanti && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedToplanti.konu}</h3>
                <p className="text-gray-400">{selectedToplanti.aciklama}</p>
              </div>
              <Badge 
                variant={selectedToplanti.durum === 'Planlı' ? 'warning' : 'success'}
                className="px-3 py-1"
              >
                {selectedToplanti.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tarih</div>
                <div className="font-medium text-white mt-1">{selectedToplanti.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Süre</div>
                <div className="font-medium text-white mt-1">{selectedToplanti.sure}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Yer</div>
                <div className="font-medium text-white mt-1">{selectedToplanti.yer}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tip</div>
                <div className="font-medium text-white mt-1">{selectedToplanti.tip}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Organizatör</div>
                <div className="font-medium text-white mt-1">{selectedToplanti.organizator}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Katılım</div>
                <div className="font-medium text-white mt-1">{selectedToplanti.kayitliKatilim} / {selectedToplanti.katilimHedefi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Katılım Oranı</div>
                <div className="font-medium text-white mt-1">%{selectedToplanti.katilimOrani}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedToplanti.notlar}</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Video Kaydı</div>
                <div className="text-white">{selectedToplanti.videoLink}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Belge</div>
                <div className="text-white">{selectedToplanti.belge}</div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Belge İndir</Button>
              {selectedToplanti.videoLink === 'var' && (
                <Button variant="secondary" leftIcon={<Video className="w-4 h-4" />}>Video İzle</Button>
              )}
              <Button variant="primary" leftIcon={<Send className="w-4 h-4" />}>Davet Gönder</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
