import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Vote, Play, Archive, NotebookPen, Calendar, Users, CheckCircle, XCircle, AlertTriangle, Activity, FileText, BarChart3, Target, Send, PlayCircle, PauseCircle, Clock, TrendingUp, UserCheck, UserX, MessageSquare } from 'lucide-react';

export default function OylamalarPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOylama, setSelectedOylama] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const oylamaData = [
    { id: 1, baslik: 'Kapalı otopark ücreti', tip: 'Çoktan seçmeli', baslangic: '2025-05-01', bitis: '2025-05-14', katilimOrani: 71, durum: 'Aktif', olusturan: 'Ahmet Yılmaz', aciklama: 'Otopark ücretlendirme politikası', toplamOy: 142, gecerliOy: 140, secenekler: ['Ücretli', 'Ücretsiz', 'Sınırlı ücretli'], sonuc: 'Ücretli - 65%', notlar: 'Yönetim kararı bekleniyor' },
    { id: 2, baslik: 'Yönetici seçimi', tip: 'Tek aday', baslangic: '2025-04-01', bitis: '2025-04-07', katilimOrani: 62, durum: 'Kapandı', olusturan: 'Mehmet Kaya', aciklama: 'Site yönetici seçimi', toplamOy: 124, gecerliOy: 122, secenekler: ['Ali Veli', 'Boş'], sonuc: 'Ali Veli - 78%', notlar: 'Seçim sonuçlandı' },
    { id: 3, baslik: 'Tadilat projesi', tip: 'Evet / Hayır', baslangic: '2025-06-01', bitis: '2025-06-10', katilimOrani: 0, durum: 'Taslak', olusturan: 'Veli Çelik', aciklama: 'Genel tadilat onayı', toplamOy: 0, gecerliOy: 0, secenekler: ['Evet', 'Hayır'], sonuc: '—', notlar: 'Proje detayları hazırlanıyor' },
    { id: 4, baslik: 'Güvenlik kamerası ekleme', tip: 'Çoktan seçmeli', baslangic: '2025-03-15', bitis: '2025-03-22', katilimOrani: 85, durum: 'Kapandı', olusturan: 'Ayşe Demir', aciklama: 'Yeni güvenlik kameraları', toplamOy: 170, gecerliOy: 168, secenekler: ['Evet', 'Hayır', 'Sınırlı'], sonuc: 'Evet - 72%', notlar: 'Kameralar kuruldu' },
    { id: 5, baslik: 'Havuz açılış saati', tip: 'Çoktan seçmeli', baslangic: '2025-02-10', bitis: '2025-02-17', katilimOrani: 78, durum: 'Kapandı', olusturan: 'Fatma Kaya', aciklama: 'Havuz kullanım saatleri', toplamOy: 156, gecerliOy: 154, secenekler: ['06:00-22:00', '07:00-21:00', '08:00-20:00'], sonuc: '07:00-21:00 - 58%', notlar: 'Yeni saatler uygulandı' },
    { id: 6, baslik: 'Çöp toplama sistemi', tip: 'Evet / Hayır', baslangic: '2025-01-05', bitis: '2025-01-12', katilimOrani: 91, durum: 'Kapandı', olusturan: 'Hasan Ak', aciklama: 'Yeni çöp toplama sistemi', toplamOy: 182, gecerliOy: 180, secenekler: ['Evet', 'Hayır'], sonuc: 'Evet - 84%', notlar: 'Sistem değiştirildi' },
    { id: 7, baslik: 'Yeni yıl kutlaması bütçesi', tip: 'Çoktan seçmeli', baslangic: '2024-12-01', bitis: '2024-12-08', katilimOrani: 88, durum: 'Kapandı', olusturan: 'Zeynep Ak', aciklama: 'Yeni yıl etkinliği bütçesi', toplamOy: 176, gecerliOy: 174, secenekler: ['5000 TL', '7500 TL', '10000 TL'], sonuc: '7500 TL - 63%', notlar: 'Bütçe onaylandı' },
    { id: 8, baslik: 'Asansör bakım sözleşmesi', tip: 'Evet / Hayır', baslangic: '2024-11-15', bitis: '2024-11-22', katilimOrani: 76, durum: 'Kapandı', olusturan: 'Ali Demir', aciklama: 'Asansör bakım firması seçimi', toplamOy: 152, gecerliOy: 150, secenekler: ['Evet', 'Hayır'], sonuc: 'Evet - 68%', notlar: 'Sözleşme imzalandı' },
  ];

  const filteredData = oylamaData.filter(oylama => {
    const matchesSearch = oylama.baslik.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || oylama.durum === durumFilter;
    return matchesSearch && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamOylama: oylamaData.length,
    aktif: oylamaData.filter(o => o.durum === 'Aktif').length,
    kapandi: oylamaData.filter(o => o.durum === 'Kapandı').length,
    taslak: oylamaData.filter(o => o.durum === 'Taslak').length,
    toplamOy: oylamaData.reduce((acc, o) => acc + o.toplamOy, 0),
    ortalamaKatilim: Math.round(oylamaData.reduce((acc, o) => acc + o.katilimOrani, 0) / oylamaData.length),
    coktanSecmeli: oylamaData.filter(o => o.tip === 'Çoktan seçmeli').length,
    evetHayir: oylamaData.filter(o => o.tip === 'Evet / Hayır').length,
  };

  const durumlar = [...new Set(oylamaData.map(o => o.durum))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'baslik', title: 'Başlık' },
    { key: 'tip', title: 'Tip' },
    { key: 'donem', title: 'Dönem' },
    { key: 'katilim', title: 'Katılım' },
    { key: 'sonuc', title: 'Sonuç' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(oylama => ({
    ...oylama,
    baslik: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{oylama.baslik}</div>
        <div className="text-xs text-gray-500 mt-1">{oylama.aciklama}</div>
        <div className="text-xs text-blue-400 mt-1">{oylama.olusturan}</div>
      </div>
    ),
    tip: (
      <Badge 
        variant={
          oylama.tip === 'Çoktan seçmeli' ? 'success' :
          oylama.tip === 'Tek aday' ? 'info' :
          'warning'
        }
        className={
          oylama.tip === 'Çoktan seçmeli' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          oylama.tip === 'Tek aday' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {oylama.tip === 'Çoktan seçmeli' ? <Vote className="w-3 h-3 mr-1" /> :
         oylama.tip === 'Tek aday' ? <UserCheck className="w-3 h-3 mr-1" /> :
         <CheckCircle className="w-3 h-3 mr-1" />}
        {oylama.tip}
      </Badge>
    ),
    donem: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <div>
          <div className="text-sm text-white">{oylama.baslangic}</div>
          <div className="text-xs text-gray-500">{oylama.bitis}</div>
        </div>
      </div>
    ),
    katilim: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-gray-400" />
          <span className="text-white font-medium">{oylama.toplamOy}</span>
          <span className="text-gray-500">oy</span>
        </div>
        <div className="text-xs text-emerald-400 mt-1">%{oylama.katilimOrani}</div>
      </div>
    ),
    sonuc: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{oylama.sonuc}</div>
        {oylama.gecerliOy > 0 && (
          <div className="text-xs text-gray-500 mt-1">{oylama.gecerliOy} geçerli oy</div>
        )}
      </div>
    ),
    durum: (
      <Badge 
        variant={
          oylama.durum === 'Aktif' ? 'success' :
          oylama.durum === 'Kapandı' ? 'default' :
          'warning'
        }
        className={
          oylama.durum === 'Aktif' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          oylama.durum === 'Kapandı' ? 'bg-gray-500/20 text-gray-400 border-gray-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {oylama.durum === 'Aktif' ? <PlayCircle className="w-3 h-3 mr-1" /> :
         oylama.durum === 'Kapandı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         <PauseCircle className="w-3 h-3 mr-1" />}
        {oylama.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedOylama(oylama); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <BarChart3 className="w-4 h-4" />
        </Button>
        {oylama.durum === 'Aktif' && (
          <Button variant="ghost" size="sm" className="text-green-400">
            <Send className="w-4 h-4" />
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
            <Vote className="w-6 h-6 text-pink-400" />
            Oylamalar
          </h1>
          <p className="text-gray-400 mt-1">Dijital oylama akışı; katılım yüzdesi ikincil bilgi olarak kaldı.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Oylama Başlat
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-pink-600/20 to-rose-600/20 border-pink-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center">
              <Vote className="w-5 h-5 text-pink-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-pink-400">{stats.toplamOylama}</div>
              <div className="text-sm text-gray-400">Toplam Oylama</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm oylamalar</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Play className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.aktif}</div>
              <div className="text-sm text-gray-400">Aktif</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Devam eden oylamalar</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamOy}</div>
              <div className="text-sm text-gray-400">Toplam Oy</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Alınan oylar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">%{stats.ortalamaKatilim}</div>
              <div className="text-sm text-gray-400">Ortalama Katılım</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Genel katılım oranı</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Oylama Tipi Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Vote className="w-4 h-4" />Çoktan seçmeli</span>
                <span className="text-green-400">{stats.coktanSecmeli} oylama</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.coktanSecmeli / stats.toplamOylama) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><CheckCircle className="w-4 h-4" />Evet / Hayır</span>
                <span className="text-blue-400">{stats.evetHayir} oylama</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.evetHayir / stats.toplamOylama) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Oylama Performansı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Tamamlanan</div>
              <div className="text-2xl font-bold text-pink-400">{stats.kapandi}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Taslak</div>
              <div className="text-xl font-bold text-amber-400">{stats.taslak}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Aktif Organizatör</div>
              <div className="text-xl font-bold text-purple-400">{[...new Set(oylamaData.map(o => o.olusturan))].length} kişi</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Başarı Oranı</div>
              <div className="text-xl font-bold text-green-400">{((stats.kapandi / stats.toplamOylama) * 100).toFixed(1)}%</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Başlık ara..."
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Oylama Detayı" size="md">
        {selectedOylama && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedOylama.baslik}</h3>
                <p className="text-gray-400">{selectedOylama.aciklama}</p>
              </div>
              <Badge 
                variant={
                  selectedOylama.durum === 'Aktif' ? 'success' :
                  selectedOylama.durum === 'Kapandı' ? 'default' :
                  'warning'
                }
                className="px-3 py-1"
              >
                {selectedOylama.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Oylama Tipi</div>
                <div className="font-medium text-white mt-1">{selectedOylama.tip}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Oluşturan</div>
                <div className="font-medium text-white mt-1">{selectedOylama.olusturan}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Başlangıç</div>
                <div className="font-medium text-white mt-1">{selectedOylama.baslangic}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Bitiş</div>
                <div className="font-medium text-white mt-1">{selectedOylama.bitis}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Toplam Oy</div>
                <div className="font-medium text-white mt-1">{selectedOylama.toplamOy}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Geçerli Oy</div>
                <div className="font-medium text-white mt-1">{selectedOylama.gecerliOy}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Katılım Oranı</div>
                <div className="font-medium text-white mt-1">%{selectedOylama.katilimOrani}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Seçenekler</div>
              <div className="space-y-2">
                {selectedOylama.secenekler.map((secenek: string, index: number) => (
                  <div key={index} className="text-white">• {secenek}</div>
                ))}
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Sonuç</div>
              <div className="text-white font-medium">{selectedOylama.sonuc}</div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedOylama.notlar}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="secondary" leftIcon={<BarChart3 className="w-4 h-4" />}>İstatistikler</Button>
              {selectedOylama.durum === 'Aktif' && (
                <Button variant="primary" leftIcon={<Send className="w-4 h-4" />}>Hatırlatma Gönder</Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
