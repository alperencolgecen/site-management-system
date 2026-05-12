import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Megaphone, Calendar, User, FileText, Bell, Info, AlertTriangle } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function DuyurularPage() {
  const [search, setSearch] = useState('');
  const [kategoriFilter, setKategoriFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDuyuru, setSelectedDuyuru] = useState<any>(null);

  // Gerçekçi duyuru verileri
  const duyuruData = [
    { id: 1, baslik: 'Ocak Ayı Aidat Ödemeleri Hakkında', kategori: 'Mali', tarih: '05.01.2024', yayinlayan: 'Ahmet Yılmaz', durum: 'Yayında', oncelik: 'Yüksek', goruntulenme: 245, icerik: 'Değerli sakinlerimiz, Ocak ayı aidat ödemelerinizi 15 Ocak tarihine kadar yatırmanızı rica ederiz.' },
    { id: 2, baslik: 'Havuz Bakım ve Temizlik Çalışması', kategori: 'Sosyal', tarih: '10.01.2024', yayinlayan: 'Ayşe Demir', durum: 'Yayında', oncelik: 'Normal', goruntulenme: 189, icerik: 'Havuzumuzda bakım çalışması nedeniyle 15-17 Ocak tarihleri arasında havuz kapalı olacaktır.' },
    { id: 3, baslik: 'Yeni Otopark Düzeni ve Kuralları', kategori: 'Genel', tarih: '12.01.2024', yayinlayan: 'Mehmet Kaya', durum: 'Taslak', oncelik: 'Normal', goruntulenme: 0, icerik: 'Otopark kullanım kuralları güncellenmiştir. Lütfen yeni düzeni inceleyiniz.' },
    { id: 4, baslik: 'Acil: Elektrik Kesintisi Bildirimi', kategori: 'Teknik', tarih: '14.01.2024', yayinlayan: 'Admin', durum: 'Yayında', oncelik: 'Acil', goruntulenme: 312, icerik: 'Yarın 10:00-14:00 saatleri arasında planlı elektrik kesintisi olacaktır.' },
    { id: 5, baslik: 'Site Bahçesi Peyzaj Çalışması', kategori: 'Genel', tarih: '08.01.2024', yayinlayan: 'Fatma Şahin', durum: 'Yayında', oncelik: 'Düşük', goruntulenme: 156, icerik: 'Bahçe düzenleme çalışmaları bu hafta sonu yapılacaktır.' },
    { id: 6, baslik: 'Asansör Bakım Programı', kategori: 'Teknik', tarih: '01.01.2024', yayinlayan: 'Ali Öztürk', durum: 'Arşiv', oncelik: 'Normal', goruntulenme: 98, icerik: 'Aylık asansör bakımı tamamlanmıştır.' },
  ];

  const filteredData = duyuruData.filter(d => {
    const matchesSearch = d.baslik.toLowerCase().includes(search.toLowerCase()) ||
                         d.icerik.toLowerCase().includes(search.toLowerCase());
    const matchesKategori = !kategoriFilter || d.kategori === kategoriFilter;
    const matchesDurum = !durumFilter || d.durum === durumFilter;
    return matchesSearch && matchesKategori && matchesDurum;
  });

  const stats = {
    toplam: duyuruData.length,
    yayinda: duyuruData.filter(d => d.durum === 'Yayında').length,
    taslak: duyuruData.filter(d => d.durum === 'Taslak').length,
    arsiv: duyuruData.filter(d => d.durum === 'Arşiv').length,
    toplamGoruntulenme: duyuruData.reduce((acc, d) => acc + d.goruntulenme, 0),
  };

  const kategoriler = [...new Set(duyuruData.map(d => d.kategori))];

  const getKategoriIcon = (kategori: string) => {
    switch (kategori) {
      case 'Mali': return <FileText className="w-4 h-4 text-amber-400" />;
      case 'Sosyal': return <Bell className="w-4 h-4 text-pink-400" />;
      case 'Teknik': return <Info className="w-4 h-4 text-blue-400" />;
      default: return <Megaphone className="w-4 h-4 text-gray-400" />;
    }
  };

  const getOncelikColor = (oncelik: string) => {
    switch (oncelik) {
      case 'Acil': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Yüksek': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Normal': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-8">
      <ModuleHero
        title="Duyuru Yönetimi"
        subtitle="Site duyurularını tek bakışta yönetin — haberleşmeyi sağlayın."
        accentColor="#F59E0B"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<FileText className="w-4 h-4" />}>
              Rapor Al
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni Duyuru
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-3xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Duyuru</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-3xl font-bold text-green-400">{stats.yayinda}</div>
          <div className="text-sm text-gray-400">Yayında</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-3xl font-bold text-amber-400">{stats.taslak}</div>
          <div className="text-sm text-gray-400">Taslak</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-3xl font-bold text-purple-400">{stats.toplamGoruntulenme}</div>
          <div className="text-sm text-gray-400">Toplam Görüntülenme</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Duyuru başlığı ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={kategoriFilter} onChange={(e) => setKategoriFilter(e.target.value)} options={[{ value: '', label: 'Tüm Kategoriler' }, ...kategoriler.map(k => ({ value: k, label: k }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, { value: 'Yayında', label: 'Yayında' }, { value: 'Taslak', label: 'Taslak' }, { value: 'Arşiv', label: 'Arşiv' }]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredData.map(duyuru => (
            <Card key={duyuru.id} className={`hover:border-indigo-500/50 transition-colors ${duyuru.durum === 'Taslak' ? 'opacity-70' : ''}`}>
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  duyuru.kategori === 'Mali' ? 'bg-amber-500/20' :
                  duyuru.kategori === 'Sosyal' ? 'bg-pink-500/20' :
                  duyuru.kategori === 'Teknik' ? 'bg-blue-500/20' : 'bg-gray-500/20'
                }`}>
                  {getKategoriIcon(duyuru.kategori)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-white truncate">{duyuru.baslik}</h3>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getOncelikColor(duyuru.oncelik)}`}>
                      {duyuru.oncelik === 'Acil' && <AlertTriangle className="w-3 h-3 mr-1" />}
                      {duyuru.oncelik}
                    </span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${
                      duyuru.durum === 'Yayında' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                      duyuru.durum === 'Taslak' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
                      'bg-gray-500/20 text-gray-400 border-gray-500/30'
                    }`}>
                      {duyuru.durum}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 line-clamp-2">{duyuru.icerik}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {duyuru.tarih}</span>
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {duyuru.yayinlayan}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {duyuru.goruntulenme} görüntülenme</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => { setSelectedDuyuru(duyuru); setIsModalOpen(true); }}>
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-400">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Duyuru Detayı" size="lg">
        {selectedDuyuru && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-gray-700">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                selectedDuyuru.kategori === 'Mali' ? 'bg-amber-500/20' :
                selectedDuyuru.kategori === 'Sosyal' ? 'bg-pink-500/20' :
                selectedDuyuru.kategori === 'Teknik' ? 'bg-blue-500/20' : 'bg-gray-500/20'
              }`}>
                {getKategoriIcon(selectedDuyuru.kategori)}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedDuyuru.baslik}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getOncelikColor(selectedDuyuru.oncelik)}`}>
                    {selectedDuyuru.oncelik}
                  </span>
                  <span className="text-sm text-gray-400">{selectedDuyuru.kategori}</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <p className="text-gray-300 leading-relaxed">{selectedDuyuru.icerik}</p>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {selectedDuyuru.tarih}</span>
                <span className="flex items-center gap-1"><User className="w-4 h-4" /> {selectedDuyuru.yayinlayan}</span>
              </div>
              <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {selectedDuyuru.goruntulenme} görüntülenme</span>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
