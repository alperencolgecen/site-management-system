import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, ListOrdered, Type, ToggleRight, Shuffle, Star, MessageSquare, CheckSquare, Radio, FileText, BarChart3, Users, CheckCircle, XCircle, AlertTriangle, Activity, Clock, Target, Send, PlayCircle, PauseCircle } from 'lucide-react';

export default function AnketSorulariPage() {
  const [search, setSearch] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSoru, setSelectedSoru] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const soruData = [
    { id: 1, anket: 'Site memnuniyeti 2025', soruMetni: 'Genel memnuniyet düzeyiniz?', tip: 'Likert', zorunlu: true, sira: 1, durum: 'Yayında', olusturan: 'Ahmet Yılmaz', olusturmaTarihi: '2025-04-25', yanitSayisi: 186, ortalamaPuan: 4.2, secenekler: '1-5 arası puanlama', aciklama: 'Memnuniyet ölçümü' },
    { id: 2, anket: 'Site memnuniyeti 2025', soruMetni: 'Önerileriniz', tip: 'Metin', zorunlu: false, sira: 2, durum: 'Yayında', olusturan: 'Ahmet Yılmaz', olusturmaTarihi: '2025-04-25', yanitSayisi: 142, ortalamaPuan: 0, secenekler: 'Açık metin', aciklama: 'Açık uçlu öneriler' },
    { id: 3, anket: 'Tesis kullanım anketi', soruMetni: 'Hangi tesisi daha sık kullanıyorsunuz?', tip: 'Çoktan seçmeli', zorunlu: true, sira: 1, durum: 'Kapandı', olusturan: 'Mehmet Kaya', olusturmaTarihi: '2025-04-01', yanitSayisi: 54, ortalamaPuan: 0, secenekler: 'Havuz, Spor Salonu, Otopark, Çocuk Parkı', aciklama: 'Tercih ölçümü' },
    { id: 4, anket: 'Alt yapı iyileştirme', soruMetni: 'Öncelikli yatırım alanı', tip: 'Çoktan seçmeli', zorunlu: true, sira: 1, durum: 'Taslak', olusturan: 'Veli Çelik', olusturmaTarihi: '2025-05-10', yanitSayisi: 0, ortalamaPuan: 0, secenekler: 'Yol, Su, Elektrik, İnternet', aciklama: 'Öncelik belirleme' },
    { id: 5, anket: 'Güvenlik hizmetleri', soruMetni: 'Güvenlik personelinin yeterliliği?', tip: 'Likert', zorunlu: true, sira: 1, durum: 'Kapandı', olusturan: 'Ayşe Demir', olusturmaTarihi: '2025-03-15', yanitSayisi: 142, ortalamaPuan: 4.5, secenekler: '1-5 arası puanlama', aciklama: 'Güvenlik değerlendirmesi' },
    { id: 6, anket: 'Güvenlik hizmetleri', soruMetni: 'Güvenlik ile ilgili şikayetleriniz', tip: 'Metin', zorunlu: false, sira: 2, durum: 'Kapandı', olusturan: 'Ayşe Demir', olusturmaTarihi: '2025-03-15', yanitSayisi: 89, ortalamaPuan: 0, secenekler: 'Açık metin', aciklama: 'Şikayet toplama' },
    { id: 7, anket: 'Temizlik hizmetleri', soruMetni: 'Temizlik sıklığı yeterli mi?', tip: 'Likert', zorunlu: true, sira: 1, durum: 'Kapandı', olusturan: 'Fatma Kaya', olusturmaTarihi: '2025-03-01', yanitSayisi: 89, ortalamaPuan: 3.9, secenekler: '1-5 arası puanlama', aciklama: 'Temizlik kalitesi' },
    { id: 8, anket: 'Sosyal etkinlikler', soruMetni: 'Katılmak istediğiniz etkinlikler', tip: 'Çoktan seçmeli', zorunlu: true, sira: 1, durum: 'Yayında', olusturan: 'Hasan Ak', olusturmaTarihi: '2025-05-05', yanitSayisi: 45, ortalamaPuan: 0, secenekler: 'Piknik, Konser, Spor Turnuvası, Sanat Atölyesi', aciklama: 'Etkinlik tercihleri' },
  ];

  const filteredData = soruData.filter(soru => {
    const matchesSearch = soru.anket.toLowerCase().includes(search.toLowerCase()) ||
                         soru.soruMetni.toLowerCase().includes(search.toLowerCase());
    const matchesTip = !tipFilter || soru.tip === tipFilter;
    const matchesDurum = !durumFilter || soru.durum === durumFilter;
    return matchesSearch && matchesTip && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamSoru: soruData.length,
    zorunlu: soruData.filter(s => s.zorunlu).length,
    yayinda: soruData.filter(s => s.durum === 'Yayında').length,
    kapandi: soruData.filter(s => s.durum === 'Kapandı').length,
    taslak: soruData.filter(s => s.durum === 'Taslak').length,
    tipCesidi: [...new Set(soruData.map(s => s.tip))].length,
    toplamYanit: soruData.reduce((acc, s) => acc + s.yanitSayisi, 0),
    ortalamaPuan: (soruData.filter(s => s.ortalamaPuan > 0).reduce((acc, s) => acc + s.ortalamaPuan, 0) / soruData.filter(s => s.ortalamaPuan > 0).length).toFixed(1),
  };

  const tipler = [...new Set(soruData.map(s => s.tip))];
  const durumlar = [...new Set(soruData.map(s => s.durum))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'anket', title: 'Anket' },
    { key: 'soruMetni', title: 'Soru' },
    { key: 'tip', title: 'Tip' },
    { key: 'zorunlu', title: 'Zorunlu' },
    { key: 'sira', title: 'Sıra' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(soru => ({
    ...soru,
    anket: (
      <div className="flex items-center gap-2">
        <Target className="w-4 h-4 text-gray-400" />
        <span className="text-white">{soru.anket}</span>
      </div>
    ),
    soruMetni: (
      <div className="max-w-sm">
        <div className="font-medium text-white line-clamp-2">{soru.soruMetni}</div>
        <div className="text-xs text-gray-500 mt-1">{soru.aciklama}</div>
        <div className="text-xs text-blue-400 mt-1">{soru.yanitSayisi} yanıt</div>
      </div>
    ),
    tip: (
      <Badge 
        variant={
          soru.tip === 'Likert' ? 'success' :
          soru.tip === 'Metin' ? 'info' :
          'warning'
        }
        className={
          soru.tip === 'Likert' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          soru.tip === 'Metin' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {soru.tip === 'Likert' ? <Star className="w-3 h-3 mr-1" /> :
         soru.tip === 'Metin' ? <MessageSquare className="w-3 h-3 mr-1" /> :
         <CheckSquare className="w-3 h-3 mr-1" />}
        {soru.tip}
      </Badge>
    ),
    zorunlu: (
      <div className="flex items-center gap-2">
        <ToggleRight className="w-4 h-4 text-gray-400" />
        <span className={`text-sm ${
          soru.zorunlu ? 'text-amber-400' : 'text-gray-500'
        }`}>
          {soru.zorunlu ? 'Evet' : 'Hayır'}
        </span>
      </div>
    ),
    sira: (
      <div className="flex items-center gap-2">
        <ListOrdered className="w-4 h-4 text-gray-400" />
        <span className="text-white font-medium">{soru.sira}</span>
      </div>
    ),
    durum: (
      <Badge 
        variant={
          soru.durum === 'Yayında' ? 'success' :
          soru.durum === 'Kapandı' ? 'default' :
          'warning'
        }
        className={
          soru.durum === 'Yayında' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          soru.durum === 'Kapandı' ? 'bg-gray-500/20 text-gray-400 border-gray-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {soru.durum === 'Yayında' ? <PlayCircle className="w-3 h-3 mr-1" /> :
         soru.durum === 'Kapandı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         <PauseCircle className="w-3 h-3 mr-1" />}
        {soru.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedSoru(soru); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <BarChart3 className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <ListOrdered className="w-6 h-6 text-purple-400" />
            Anket Soruları
          </h1>
          <p className="text-gray-400 mt-1">Tip ve zorunluluk rozetleri; soru gövdesi iki satırla sınırlı.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Soru Ekle
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <ListOrdered className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">{stats.toplamSoru}</div>
              <div className="text-sm text-gray-400">Toplam Soru</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm sorular</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <ToggleRight className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.zorunlu}</div>
              <div className="text-sm text-gray-400">Zorunlu</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Zorunlu alanlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Shuffle className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.tipCesidi}</div>
              <div className="text-sm text-gray-400">Tip Çeşidi</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Farklı soru tipleri</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.toplamYanit}</div>
              <div className="text-sm text-gray-400">Toplam Yanıt</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Alınan yantlar</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Soru Tipi Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Star className="w-4 h-4" />Likert</span>
                <span className="text-green-400">{soruData.filter(s => s.tip === 'Likert').length} soru</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(soruData.filter(s => s.tip === 'Likert').length / stats.toplamSoru) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><MessageSquare className="w-4 h-4" />Metin</span>
                <span className="text-blue-400">{soruData.filter(s => s.tip === 'Metin').length} soru</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(soruData.filter(s => s.tip === 'Metin').length / stats.toplamSoru) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><CheckSquare className="w-4 h-4" />Çoktan seçmeli</span>
                <span className="text-amber-400">{soruData.filter(s => s.tip === 'Çoktan seçmeli').length} soru</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" style={{ width: `${(soruData.filter(s => s.tip === 'Çoktan seçmeli').length / stats.toplamSoru) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Soru Performansı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ortalama Puan</div>
              <div className="text-2xl font-bold text-purple-400">{stats.ortalamaPuan}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Yayında</div>
              <div className="text-xl font-bold text-green-400">{stats.yayinda} soru</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Kapandı</div>
              <div className="text-xl font-bold text-gray-400">{stats.kapandi} soru</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Taslak</div>
              <div className="text-xl font-bold text-amber-400">{stats.taslak} soru</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Anket veya soru ara..."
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Soru Detayı" size="md">
        {selectedSoru && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedSoru.soruMetni}</h3>
                <p className="text-gray-400">{selectedSoru.anket}</p>
              </div>
              <Badge 
                variant={
                  selectedSoru.durum === 'Yayında' ? 'success' :
                  selectedSoru.durum === 'Kapandı' ? 'default' :
                  'warning'
                }
                className="px-3 py-1"
              >
                {selectedSoru.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Soru Tipi</div>
                <div className="font-medium text-white mt-1">{selectedSoru.tip}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Sıra</div>
                <div className="font-medium text-white mt-1">{selectedSoru.sira}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Zorunlu</div>
                <div className="font-medium text-white mt-1">{selectedSoru.zorunlu ? 'Evet' : 'Hayır'}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Yanıt Sayısı</div>
                <div className="font-medium text-white mt-1">{selectedSoru.yanitSayisi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Oluşturan</div>
                <div className="font-medium text-white mt-1">{selectedSoru.olusturan}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Oluşturma Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedSoru.olusturmaTarihi}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedSoru.aciklama}</div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Seçenekler</div>
              <div className="text-white">{selectedSoru.secenekler}</div>
            </div>

            {selectedSoru.ortalamaPuan > 0 && (
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Ortalama Puan</div>
                <div className="text-white">{selectedSoru.ortalamaPuan}/5.0</div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="secondary" leftIcon={<BarChart3 className="w-4 h-4" />}>İstatistikler</Button>
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
