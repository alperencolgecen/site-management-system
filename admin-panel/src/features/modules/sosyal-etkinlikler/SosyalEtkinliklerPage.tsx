import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Sparkles, Ticket, CircleDot, PartyPopper, Activity, CheckCircle, XCircle, AlertTriangle, FileText, BarChart3, Target, Send, PlayCircle, PauseCircle, Clock, TrendingUp, MapPin, Calendar, Settings, Users, DollarSign, Star, Trophy, Music, Camera, Utensils, Gamepad2, Palette } from 'lucide-react';

export default function SosyalEtkinliklerPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEtkinlik, setSelectedEtkinlik] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const etkinlikData = [
    { id: 1, etkinlik: 'Komşuluk kahvaltısı', tarih: '2025-05-18 10:00', yer: 'Sosyal tesis', kontenjan: 80, katilan: 54, ucret: 'Ücretsiz', durum: 'Yayında', organizator: 'Sosyal Komite', aciklama: 'Aylık komşuluk buluşması', etkinlikTuru: 'Yemek', sure: '2 saat', kategori: 'Sosyal', notlar: 'Katılım ücretsizdir' },
    { id: 2, etkinlik: 'Tenis turnuvası', tarih: '2025-06-02 09:00', yer: 'Kort 1-2', kontenjan: 32, katilan: 28, ucret: '200 ₺', durum: 'Kayıt açık', organizator: 'Spor Komitesi', aciklama: 'Yıllık tenis turnuvası', etkinlikTuru: 'Spor', sure: '1 gün', kategori: 'Rekreasyon', notlar: 'Ödüllü turnuva' },
    { id: 3, etkinlik: 'Sinema gecesi', tarih: '2025-04-12 20:00', yer: 'Konferans salonu', kontenjan: 60, katilan: 60, ucret: 'Ücretsiz', durum: 'Tamamlandı', organizator: 'Kültür Komitesi', aciklama: 'Aile sinema gecesi', etkinlikTuru: 'Kültürel', sure: '3 saat', kategori: 'Kültür', notlar: 'Popüler film gösterimi' },
    { id: 4, etkinlik: 'Yoga seansı', tarih: '2025-05-25 07:00', yer: 'Spor salonu', kontenjan: 25, katilan: 18, ucret: '50 ₺', durum: 'Kayıt açık', organizator: 'Sağlık Komitesi', aciklama: 'Sabah yoga seansı', etkinlikTuru: 'Spor', sure: '1 saat', kategori: 'Sağlık', notlar: 'Ekipman temin edilecek' },
    { id: 5, etkinlik: 'Resim atölyesi', tarih: '2025-05-20 14:00', yer: 'Atölye', kontenjan: 15, katilan: 12, ucret: '100 ₺', durum: 'Yayında', organizator: 'Sanat Komitesi', aciklama: 'Çocuklar için resim atölyesi', etkinlikTuru: 'Sanat', sure: '2 saat', kategori: 'Eğitim', notlar: 'Malzemeler dahil' },
    { id: 6, etkinlik: 'Müzik dinletisi', tarih: '2025-06-15 19:00', yer: 'Konferans salonu', kontenjan: 100, katilan: 45, ucret: '150 ₺', durum: 'Kayıt açık', organizator: 'Kültür Komitesi', aciklama: 'Klasik müzik dinletisi', etkinlikTuru: 'Kültürel', sure: '2 saat', kategori: 'Kültür', notlar: 'Profesyonel sanatçılar' },
    { id: 7, etkinlik: 'Piknik günü', tarih: '2025-05-30 11:00', yer: 'Site bahçesi', kontenjan: 200, katilan: 156, ucret: 'Ücretsiz', durum: 'Yayında', organizator: 'Sosyal Komite', aciklama: 'Aile piknik günü', etkinlikTuru: 'Sosyal', sure: '4 saat', kategori: 'Sosyal', notlar: 'Yemek katılımcıya ait' },
    { id: 8, etkinlik: 'Satranç turnuvası', tarih: '2025-06-10 10:00', yer: 'Oyun odası', kontenjan: 20, katilan: 16, ucret: '75 ₺', durum: 'Kayıt açık', organizator: 'Zeka Oyunları Komitesi', aciklama: 'Site satranç şampiyonası', etkinlikTuru: 'Oyun', sure: '1 gün', kategori: 'Rekreasyon', notlar: 'Tüm yaş gruplarına açık' },
  ];

  const filteredData = etkinlikData.filter(etkinlik => {
    const matchesSearch = etkinlik.etkinlik.toLowerCase().includes(search.toLowerCase()) ||
                         etkinlik.yer.toLowerCase().includes(search.toLowerCase()) ||
                         etkinlik.organizator.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || etkinlik.durum === durumFilter;
    return matchesSearch && matchesDurum;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamEtkinlik: etkinlikData.length,
    yayinda: etkinlikData.filter(e => e.durum === 'Yayında').length,
    kayitAcik: etkinlikData.filter(e => e.durum === 'Kayıt açık').length,
    tamamlandi: etkinlikData.filter(e => e.durum === 'Tamamlandı').length,
    toplamKatilimci: etkinlikData.reduce((acc, e) => acc + e.katilan, 0),
    toplamKontenjan: etkinlikData.reduce((acc, e) => acc + e.kontenjan, 0),
    ucretli: etkinlikData.filter(e => e.ucret !== 'Ücretsiz').length,
    ucretsiz: etkinlikData.filter(e => e.ucret === 'Ücretsiz').length,
    ortalamaKatilim: Math.round((etkinlikData.reduce((acc, e) => acc + e.katilan, 0) / etkinlikData.reduce((acc, e) => acc + e.kontenjan, 0)) * 100),
  };

  const durumlar = [...new Set(etkinlikData.map(e => e.durum))];
  const etkinlikTurleri = [...new Set(etkinlikData.map(e => e.etkinlikTuru))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'etkinlik', title: 'Etkinlik' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'yer', title: 'Yer' },
    { key: 'doluluk', title: 'Kontenjan' },
    { key: 'ucret', title: 'Ücret' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(etkinlik => ({
    ...etkinlik,
    etkinlik: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{etkinlik.etkinlik}</div>
        <div className="text-xs text-gray-500 mt-1">{etkinlik.organizator}</div>
        <div className="text-xs text-blue-400 mt-1">{etkinlik.etkinlikTuru}</div>
      </div>
    ),
    tarih: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <div>
            <div className="text-sm text-white">{etkinlik.tarih.split(' ')[0]}</div>
            <div className="text-xs text-gray-500">{etkinlik.tarih.split(' ')[1]}</div>
          </div>
        </div>
        <div className="text-xs text-gray-500 mt-1">{etkinlik.sure}</div>
      </div>
    ),
    yer: (
      <div className="flex items-center gap-2">
        <MapPin className="w-4 h-4 text-gray-400" />
        <span className="text-white">{etkinlik.yer}</span>
      </div>
    ),
    doluluk: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-gray-400" />
          <span className="text-white font-medium">{etkinlik.katilan}</span>
          <span className="text-gray-500">/</span>
          <span className="text-gray-400">{etkinlik.kontenjan}</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
          <div 
            className={`h-2 rounded-full ${
              (etkinlik.katilan / etkinlik.kontenjan) >= 0.8 ? 'bg-red-500' :
              (etkinlik.katilan / etkinlik.kontenjan) >= 0.5 ? 'bg-amber-500' :
              'bg-green-500'
            }`}
            style={{ width: `${(etkinlik.katilan / etkinlik.kontenjan) * 100}%` }}
          />
        </div>
        <div className="text-xs text-gray-500 mt-1">%{Math.round((etkinlik.katilan / etkinlik.kontenjan) * 100)}</div>
      </div>
    ),
    ucret: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-gray-400" />
          <span className={`font-medium ${
            etkinlik.ucret === 'Ücretsiz' ? 'text-green-400' : 'text-yellow-400'
          }`}>
            {etkinlik.ucret}
          </span>
        </div>
      </div>
    ),
    durum: (
      <Badge 
        variant={
          etkinlik.durum === 'Yayında' ? 'success' :
          etkinlik.durum === 'Kayıt açık' ? 'info' :
          'default'
        }
        className={
          etkinlik.durum === 'Yayında' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          etkinlik.durum === 'Kayıt açık' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
          'bg-gray-500/20 text-gray-400 border-gray-500/30'
        }
      >
        {etkinlik.durum === 'Yayında' ? <PlayCircle className="w-3 h-3 mr-1" /> :
         etkinlik.durum === 'Kayıt açık' ? <Ticket className="w-3 h-3 mr-1" /> :
         <CheckCircle className="w-3 h-3 mr-1" />}
        {etkinlik.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedEtkinlik(etkinlik); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <Users className="w-4 h-4" />
        </Button>
        {etkinlik.durum === 'Kayıt açık' && (
          <Button variant="ghost" size="sm" className="text-green-400">
            <Ticket className="w-4 h-4" />
          </Button>
        )}
      </div>
    ),
  }));

  const getEtkinlikIcon = (tip: string) => {
    switch (tip) {
      case 'Yemek': return <Utensils className="w-4 h-4" />;
      case 'Spor': return <Trophy className="w-4 h-4" />;
      case 'Kültürel': return <Music className="w-4 h-4" />;
      case 'Sanat': return <Palette className="w-4 h-4" />;
      case 'Sosyal': return <PartyPopper className="w-4 h-4" />;
      case 'Oyun': return <Gamepad2 className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-pink-400" />
            Sosyal Etkinlikler
          </h1>
          <p className="text-gray-400 mt-1">Kontenjan doluluk oranı yazı olarak; grafik karmaşası yok.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Etkinlik Oluştur
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-pink-600/20 to-rose-600/20 border-pink-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-pink-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-pink-400">{stats.toplamEtkinlik}</div>
              <div className="text-sm text-gray-400">Toplam Etkinlik</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm etkinlikler</div>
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
          <div className="text-xs text-gray-500">Aktif etkinlikler</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamKatilimci}</div>
              <div className="text-sm text-gray-400">Toplam Katılımcı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Kayıtlı katılımcılar</div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">%{stats.ortalamaKatilim}</div>
              <div className="text-sm text-gray-400">Ortalama Doluluk</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Genel doluluk oranı</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Etkinlik Durumları" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Yayında</div>
              <div className="text-2xl font-bold text-green-400">{stats.yayinda}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Kayıt Açık</div>
              <div className="text-xl font-bold text-blue-400">{stats.kayitAcik}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Tamamlandı</div>
              <div className="text-xl font-bold text-gray-400">{stats.tamamlandi}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Ücretli / Ücretsiz</div>
              <div className="text-xl font-bold text-yellow-400">{stats.ucretli} / {stats.ucretsiz}</div>
            </div>
          </div>
        </Card>

        <Card title="Etkinlik Türleri" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {etkinlikTurleri.map(tip => {
              const tipEtkinlikleri = etkinlikData.filter(e => e.etkinlikTuru === tip);
              const toplamKatilim = tipEtkinlikleri.reduce((acc, e) => acc + e.katilan, 0);
              const toplamKontenjan = tipEtkinlikleri.reduce((acc, e) => acc + e.kontenjan, 0);
              
              return (
                <div key={tip} className="bg-gray-800/50 rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-medium flex items-center gap-2">
                      {getEtkinlikIcon(tip)}
                      {tip}
                    </span>
                    <span className="text-gray-400 text-sm">{tipEtkinlikleri.length} etkinlik</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-gray-500">Toplam Katılım</div>
                      <div className="text-blue-400">{toplamKatilim} kişi</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Kontenjan</div>
                      <div className="text-green-400">{toplamKontenjan} kişi</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Etkinlik veya yer ara..."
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Etkinlik Detayı" size="md">
        {selectedEtkinlik && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedEtkinlik.etkinlik}</h3>
                <p className="text-gray-400">{selectedEtkinlik.aciklama}</p>
              </div>
              <Badge 
                variant={
                  selectedEtkinlik.durum === 'Yayında' ? 'success' :
                  selectedEtkinlik.durum === 'Kayıt açık' ? 'info' :
                  'default'
                }
                className="px-3 py-1"
              >
                {selectedEtkinlik.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tarih</div>
                <div className="font-medium text-white mt-1">{selectedEtkinlik.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Süre</div>
                <div className="font-medium text-white mt-1">{selectedEtkinlik.sure}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Yer</div>
                <div className="font-medium text-white mt-1">{selectedEtkinlik.yer}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Organizatör</div>
                <div className="font-medium text-white mt-1">{selectedEtkinlik.organizator}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Etkinlik Türü</div>
                <div className="font-medium text-white mt-1 flex items-center gap-2">
                  {getEtkinlikIcon(selectedEtkinlik.etkinlikTuru)}
                  {selectedEtkinlik.etkinlikTuru}
                </div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kategori</div>
                <div className="font-medium text-white mt-1">{selectedEtkinlik.kategori}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kontenjan</div>
                <div className="font-medium text-white mt-1">{selectedEtkinlik.kontenjan} kişi</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Katılım</div>
                <div className="font-medium text-white mt-1">{selectedEtkinlik.katilan} kişi</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Ücret</div>
                <div className="text-white font-medium">{selectedEtkinlik.ucret}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Doluluk Oranı</div>
                <div className="text-white font-medium">%{Math.round((selectedEtkinlik.katilan / selectedEtkinlik.kontenjan) * 100)}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedEtkinlik.notlar}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="secondary" leftIcon={<Users className="w-4 h-4" />}>Katılımcı Listesi</Button>
              {selectedEtkinlik.durum === 'Kayıt açık' && (
                <Button variant="primary" leftIcon={<Ticket className="w-4 h-4" />}>Kayıt Yap</Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
