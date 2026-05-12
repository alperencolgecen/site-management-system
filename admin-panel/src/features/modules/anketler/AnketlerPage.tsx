import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, ClipboardList, Radio, PartyPopper, FileQuestion, Calendar, Users, CheckCircle, XCircle, AlertTriangle, Activity, FileText, BarChart3, TrendingUp, Clock, Target, Send, PauseCircle, PlayCircle } from 'lucide-react';

export default function AnketlerPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAnket, setSelectedAnket] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const anketData = [
    { id: 1, baslik: 'Site memnuniyeti 2025', site: 'Güneş Sitesi', soruSayisi: 12, katilim: 186, baslangic: '2025-05-01', bitis: '2025-05-15', durum: 'Yayında', olusturan: 'Ahmet Yılmaz', aciklama: 'Yıllık memnuniyet anketi', hedefKatilim: 200, ortalamaPuan: 4.2, tamamlanmaOrani: 93, sonKatilim: '2025-05-14 23:45', yanitOrani: 85 },
    { id: 2, baslik: 'Tesis kullanım anketi', site: 'Deniz Sitesi', soruSayisi: 8, katilim: 54, baslangic: '2025-04-10', bitis: '2025-04-25', durum: 'Kapandı', olusturan: 'Mehmet Kaya', aciklama: 'Tesis kullanım alışkanlıkları', hedefKatilim: 100, ortalamaPuan: 3.8, tamamlanmaOrani: 54, sonKatilim: '2025-04-25 18:30', yanitOrani: 67 },
    { id: 3, baslik: 'Alt yapı iyileştirme', site: 'Orman Sitesi', soruSayisi: 15, katilim: 0, baslangic: '2025-06-01', bitis: '2025-06-20', durum: 'Taslak', olusturan: 'Veli Çelik', aciklama: 'Alt yapı çalışmaları öncesi', hedefKatilim: 150, ortalamaPuan: 0, tamamlanmaOrani: 0, sonKatilim: '—', yanitOrani: 0 },
    { id: 4, baslik: 'Güvenlik hizmetleri', site: 'Güneş Sitesi', soruSayisi: 10, katilim: 142, baslangic: '2025-04-01', bitis: '2025-04-15', durum: 'Kapandı', olusturan: 'Ayşe Demir', aciklama: 'Güvenlik memnuniyet ölçümü', hedefKatilim: 180, ortalamaPuan: 4.5, tamamlanmaOrani: 79, sonKatilim: '2025-04-15 16:20', yanitOrani: 88 },
    { id: 5, baslik: 'Temizlik hizmetleri', site: 'Deniz Sitesi', soruSayisi: 6, katilim: 89, baslangic: '2025-03-15', bitis: '2025-03-30', durum: 'Kapandı', olusturan: 'Fatma Kaya', aciklama: 'Temizlik kalitesi değerlendirmesi', hedefKatilim: 120, ortalamaPuan: 3.9, tamamlanmaOrani: 74, sonKatilim: '2025-03-30 14:15', yanitOrani: 92 },
    { id: 6, baslik: 'Sosyal etkinlikler', site: 'Orman Sitesi', soruSayisi: 8, katilim: 45, baslangic: '2025-05-10', bitis: '2025-05-25', durum: 'Yayında', olusturan: 'Hasan Ak', aciklama: 'Sosyal etkinlik tercihleri', hedefKatilim: 80, ortalamaPuan: 4.1, tamamlanmaOrani: 56, sonKatilim: '2025-05-14 20:30', yanitOrani: 78 },
    { id: 7, baslik: 'Yönetim hizmetleri', site: 'Güneş Sitesi', soruSayisi: 14, katilim: 178, baslangic: '2025-02-01', bitis: '2025-02-15', durum: 'Kapandı', olusturan: 'Zeynep Ak', aciklama: 'Yönetim performans değerlendirmesi', hedefKatilim: 200, ortalamaPuan: 4.3, tamamlanmaOrani: 89, sonKatilim: '2025-02-15 17:45', yanitOrani: 91 },
    { id: 8, baslik: 'Otopark yönetimi', site: 'Deniz Sitesi', soruSayisi: 7, katilim: 67, baslangic: '2025-01-20', bitis: '2025-02-05', durum: 'Kapandı', olusturan: 'Ali Demir', aciklama: 'Otopark kullanım memnuniyeti', hedefKatilim: 100, ortalamaPuan: 3.7, tamamlanmaOrani: 67, sonKatilim: '2025-02-05 19:00', yanitOrani: 84 },
  ];

  const filteredData = anketData.filter(anket => {
    const matchesSearch = anket.baslik.toLowerCase().includes(search.toLowerCase()) ||
                         anket.site.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || anket.durum === durumFilter;
    return matchesSearch && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamAnket: anketData.length,
    yayinda: anketData.filter(a => a.durum === 'Yayında').length,
    kapandi: anketData.filter(a => a.durum === 'Kapandı').length,
    taslak: anketData.filter(a => a.durum === 'Taslak').length,
    toplamKatilim: anketData.reduce((acc, a) => acc + a.katilim, 0),
    ortalamaPuan: (anketData.reduce((acc, a) => acc + a.ortalamaPuan, 0) / anketData.filter(a => a.ortalamaPuan > 0).length).toFixed(1),
    ortalamaTamamlanma: Math.round(anketData.reduce((acc, a) => acc + a.tamamlanmaOrani, 0) / anketData.length),
    toplamSoru: anketData.reduce((acc, a) => acc + a.soruSayisi, 0),
  };

  const durumlar = [...new Set(anketData.map(a => a.durum))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'baslik', title: 'Başlık' },
    { key: 'site', title: 'Site' },
    { key: 'soruSayisi', title: 'Soru' },
    { key: 'katilim', title: 'Katılım' },
    { key: 'donem', title: 'Dönem' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(anket => ({
    ...anket,
    baslik: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{anket.baslik}</div>
        <div className="text-xs text-gray-500 mt-1">{anket.aciklama}</div>
        <div className="text-xs text-blue-400 mt-1">{anket.olusturan}</div>
      </div>
    ),
    site: (
      <div className="flex items-center gap-2">
        <Target className="w-4 h-4 text-gray-400" />
        <span className="text-white">{anket.site}</span>
      </div>
    ),
    soruSayisi: (
      <div className="flex items-center gap-2">
        <FileQuestion className="w-4 h-4 text-gray-400" />
        <span className="text-white font-medium">{anket.soruSayisi}</span>
      </div>
    ),
    katilim: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-gray-400" />
          <span className="text-white font-medium">{anket.katilim}</span>
        </div>
        <div className="text-xs text-gray-500 mt-1">Hedef: {anket.hedefKatilim}</div>
        <div className="text-xs text-emerald-400">%{anket.tamamlanmaOrani} tamamlandı</div>
      </div>
    ),
    donem: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <div>
          <div className="text-sm text-white">{anket.baslangic}</div>
          <div className="text-xs text-gray-500">{anket.bitis}</div>
        </div>
      </div>
    ),
    durum: (
      <Badge 
        variant={
          anket.durum === 'Yayında' ? 'success' :
          anket.durum === 'Kapandı' ? 'default' :
          'warning'
        }
        className={
          anket.durum === 'Yayında' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          anket.durum === 'Kapandı' ? 'bg-gray-500/20 text-gray-400 border-gray-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {anket.durum === 'Yayında' ? <PlayCircle className="w-3 h-3 mr-1" /> :
         anket.durum === 'Kapandı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         <PauseCircle className="w-3 h-3 mr-1" />}
        {anket.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedAnket(anket); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <BarChart3 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-green-400">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <ClipboardList className="w-6 h-6 text-purple-400" />
            Anketler
          </h1>
          <p className="text-gray-400 mt-1">Katılım ve tarih aralığı birlikte; taslaklar düşük kontrastlı.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Anket Oluştur
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">{stats.toplamAnket}</div>
              <div className="text-sm text-gray-400">Toplam Anket</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm anketler</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <PlayCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.yayinda}</div>
              <div className="text-sm text-gray-400">Yayında</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Aktif anketler</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamKatilim}</div>
              <div className="text-sm text-gray-400">Toplam Katılım</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm katılımcılar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.ortalamaPuan}</div>
              <div className="text-sm text-gray-400">Ortalama Puan</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Genel memnuniyet</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Anket Durum Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><PlayCircle className="w-4 h-4" />Yayında</span>
                <span className="text-green-400">{stats.yayinda} anket</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.yayinda / stats.toplamAnket) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><CheckCircle className="w-4 h-4" />Kapandı</span>
                <span className="text-gray-400">{stats.kapandi} anket</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-gray-500 to-gray-600 rounded-full" style={{ width: `${(stats.kapandi / stats.toplamAnket) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><PauseCircle className="w-4 h-4" />Taslak</span>
                <span className="text-amber-400">{stats.taslak} anket</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" style={{ width: `${(stats.taslak / stats.toplamAnket) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Anket Performansı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama Tamamlanma</div>
              <div className="text-2xl font-bold text-purple-400">%{stats.ortalamaTamamlanma}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Toplam Soru Sayısı</div>
              <div className="text-xl font-bold text-blue-400">{stats.toplamSoru} soru</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Yanıt Oranı</div>
              <div className="text-xl font-bold text-green-400">%{Math.round(anketData.reduce((acc, a) => acc + a.yanitOrani, 0) / anketData.length)}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Aktif Site Sayısı</div>
              <div className="text-xl font-bold text-amber-400">{[...new Set(anketData.map(a => a.site))].length} site</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Başlık veya site ara..."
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Anket Detayı" size="md">
        {selectedAnket && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedAnket.baslik}</h3>
                <p className="text-gray-400">{selectedAnket.site}</p>
              </div>
              <Badge 
                variant={
                  selectedAnket.durum === 'Yayında' ? 'success' :
                  selectedAnket.durum === 'Kapandı' ? 'default' :
                  'warning'
                }
                className="px-3 py-1"
              >
                {selectedAnket.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Soru Sayısı</div>
                <div className="font-medium text-white mt-1">{selectedAnket.soruSayisi} soru</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Katılım</div>
                <div className="font-medium text-white mt-1">{selectedAnket.katilim} kişi</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Hedef Katılım</div>
                <div className="font-medium text-white mt-1">{selectedAnket.hedefKatilim} kişi</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tamamlanma Oranı</div>
                <div className="font-medium text-white mt-1">%{selectedAnket.tamamlanmaOrani}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Ortalama Puan</div>
                <div className="font-medium text-white mt-1">{selectedAnket.ortalamaPuan}/5.0</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Yanıt Oranı</div>
                <div className="font-medium text-white mt-1">%{selectedAnket.yanitOrani}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Oluşturan</div>
                <div className="font-medium text-white mt-1">{selectedAnket.olusturan}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Son Katılım</div>
                <div className="font-medium text-white mt-1">{selectedAnket.sonKatilim}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedAnket.aciklama}</div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Dönem</div>
              <div className="text-white">{selectedAnket.baslangic} → {selectedAnket.bitis}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="secondary" leftIcon={<BarChart3 className="w-4 h-4" />}>İstatistikler</Button>
              <Button variant="primary" leftIcon={<Send className="w-4 h-4" />}>Anketi Gönder</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
