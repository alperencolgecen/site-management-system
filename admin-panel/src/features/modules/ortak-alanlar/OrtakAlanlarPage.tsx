import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Calendar, Users, MapPin, Camera, Star, Clock, Wifi, Coffee, TreePine, Dumbbell, Music } from 'lucide-react';

export default function OrtakAlanlarPage() {
  const [search, setSearch] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAlan, setSelectedAlan] = useState<any>(null);

  const alanData = [
    { id: 1, ad: 'Havuz Alanı', site: 'Güneş Sitesi', tip: 'Spor', durum: 'Aktif', kapasite: 50, puan: 4.8, resim: 'pool', ozellikler: ['Jakuzi', 'Duş', 'Giyinme Odası', 'Bar'], rezervasyon: 'Mevcut', acilis: '06:00', kapanis: '22:00' },
    { id: 2, ad: 'Spor Salonu', site: 'Güneş Sitesi', tip: 'Fitness', durum: 'Aktif', kapasite: 30, puan: 4.6, resim: 'gym', ozellikler: ['Modern Ekipmanlar', 'Klima', 'Duş', 'Kilitli Dolap'], rezervasyon: 'Mevcut', acilis: '06:00', kapanis: '23:00' },
    { id: 3, ad: 'Toplantı Salonu', site: 'Deniz Sitesi', tip: 'İş', durum: 'Aktif', kapasite: 20, puan: 4.9, resim: 'meeting', ozellikler: ['Projeksiyon', 'Wi-Fi', 'Kahve Makinesi', 'Beyaz Tahta'], rezervasyon: 'Gerekli', acilis: '08:00', kapanis: '18:00' },
    { id: 4, ad: 'Çocuk Parkı', site: 'Orman Sitesi', tip: 'Oyun', durum: 'Aktif', kapasite: 30, puan: 4.7, resim: 'playground', ozellikler: ['Güvenli Zemin', 'Kaydırak', 'Salıncak', 'Oyun Alanı'], rezervasyon: 'Yok', acilis: '08:00', kapanis: '20:00' },
    { id: 5, ad: 'BBQ Alanı', site: 'Yıldız Residence', tip: 'Sosyal', durum: 'Aktif', kapasite: 25, puan: 4.5, resim: 'bbq', ozellikler: ['Mangal', 'Masa & Sandalye', 'Su', 'Çöp Kutusu'], rezervasyon: 'Gerekli', acilis: '10:00', kapanis: '22:00' },
    { id: 6, ad: 'Müzik Odası', site: 'Ege Park', tip: 'Sanat', durum: 'Bakımda', kapasite: 8, puan: 4.4, resim: 'music', ozellikler: ['Piyano', 'Gitar', 'Davul', 'Ses Yalıtımı'], rezervasyon: 'Gerekli', acilis: '14:00', kapanis: '20:00' },
    { id: 7, ad: 'Bahçe', site: 'Güneş Sitesi', tip: 'Doğa', durum: 'Aktif', kapasite: 100, puan: 4.9, resim: 'garden', ozellikler: ['Çiçekler', 'Banklar', 'Aydınlatma', 'Fıskiye'], rezervasyon: 'Yok', acilis: '06:00', kapanis: '23:00' },
    { id: 8, ad: 'Oyun Odası', site: 'Deniz Sitesi', tip: 'Eğlence', durum: 'Aktif', kapasite: 15, puan: 4.3, resim: 'game', ozellikler: ['PlayStation', 'Bilardo', 'Jenga', 'Kart Oyunları'], rezervasyon: 'Gerekli', acilis: '10:00', kapanis: '22:00' },
  ];

  const filteredData = alanData.filter(a => {
    const matchesSearch = a.ad.toLowerCase().includes(search.toLowerCase()) || a.site.toLowerCase().includes(search.toLowerCase());
    const matchesTip = !tipFilter || a.tip === tipFilter;
    return matchesSearch && matchesTip;
  });

  const stats = {
    toplam: alanData.length,
    spor: alanData.filter(a => a.tip === 'Spor' || a.tip === 'Fitness').length,
    sosyal: alanData.filter(a => a.tip === 'Sosyal' || a.tip === 'Oyun').length,
    is: alanData.filter(a => a.tip === 'İş').length,
    aktif: alanData.filter(a => a.durum === 'Aktif').length,
  };

  const tipler = [...new Set(alanData.map(a => a.tip))];

  const getAlanIcon = (tip: string) => {
    switch (tip) {
      case 'Spor':
      case 'Fitness': return <Dumbbell className="w-6 h-6 text-blue-400" />;
      case 'İş': return <Users className="w-6 h-6 text-purple-400" />;
      case 'Oyun':
      case 'Eğlence': return <Star className="w-6 h-6 text-amber-400" />;
      case 'Sosyal': return <Coffee className="w-6 h-6 text-green-400" />;
      case 'Sanat': return <Music className="w-6 h-6 text-pink-400" />;
      case 'Doğa': return <TreePine className="w-6 h-6 text-emerald-400" />;
      default: return <MapPin className="w-6 h-6 text-gray-400" />;
    }
  };

  const getResimPlaceholder = (resim: string) => {
    switch (resim) {
      case 'pool': return '🏊‍♂️';
      case 'gym': return '💪';
      case 'meeting': return '💼';
      case 'playground': return '🎠';
      case 'bbq': return '🍖';
      case 'music': return '🎵';
      case 'garden': return '🌳';
      case 'game': return '🎮';
      default: return '📍';
    }
  };

  const AlanCard = ({ alan }: { alan: any }) => (
    <Card className="group hover:border-indigo-500/50 transition-all cursor-pointer" onClick={() => { setSelectedAlan(alan); setIsModalOpen(true); }}>
      <div className="aspect-video bg-gradient-to-br from-indigo-600/20 to-purple-600/20 rounded-t-lg flex items-center justify-center text-6xl">
        {getResimPlaceholder(alan.resim)}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-semibold text-white text-lg">{alan.ad}</h3>
            <p className="text-sm text-gray-500 flex items-center gap-1"><MapPin className="w-3 h-3" /> {alan.site}</p>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-sm text-gray-300">{alan.puan}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {alan.ozellikler.slice(0, 3).map((ozellik: string, i: number) => (
            <span key={i} className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-700/50 text-gray-300">
              {ozellik}
            </span>
          ))}
          {alan.ozellikler.length > 3 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-700/50 text-gray-300">
              +{alan.ozellikler.length - 3}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-3 text-gray-400">
            <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {alan.kapasite}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {alan.acilis}-{alan.kapanis}</span>
          </div>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
            alan.durum === 'Aktif' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'
          }`}>
            {alan.durum}
          </span>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Ortak Alanlar</h1>
          <p className="text-gray-400 mt-1">Site ortak alanlarını yönetin ve rezervasyon yapın</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}>
            {viewMode === 'grid' ? 'Liste' : 'Grid'}
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Yeni Alan</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
          <div className="text-3xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Alan</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-3xl font-bold text-blue-400">{stats.spor}</div>
          <div className="text-sm text-gray-400">Spor & Fitness</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-3xl font-bold text-green-400">{stats.sosyal}</div>
          <div className="text-sm text-gray-400">Sosyal & Oyun</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-3xl font-bold text-purple-400">{stats.is}</div>
          <div className="text-sm text-gray-400">İş Alanları</div>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border-emerald-500/30">
          <div className="text-3xl font-bold text-emerald-400">{stats.aktif}</div>
          <div className="text-sm text-gray-400">Aktif</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Alan adı veya site ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={tipFilter} onChange={(e) => setTipFilter(e.target.value)} options={[{ value: '', label: 'Tüm Tipler' }, ...tipler.map(t => ({ value: t, label: t }))]} className="w-40" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredData.map(alan => <AlanCard key={alan.id} alan={alan} />)}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredData.map(alan => (
              <Card key={alan.id} className="hover:border-indigo-500/50 transition-colors cursor-pointer" onClick={() => { setSelectedAlan(alan); setIsModalOpen(true); }}>
                <div className="flex items-center gap-4 p-4">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-indigo-600/20 to-purple-600/20 flex items-center justify-center text-2xl">
                    {getResimPlaceholder(alan.resim)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-white text-lg">{alan.ad}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span className="text-sm text-gray-300">{alan.puan}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">{alan.site} • {alan.tip}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {alan.kapasite} kişi</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {alan.acilis}-{alan.kapanis}</span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        alan.durum === 'Aktif' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {alan.durum}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Alan Detayı" size="lg">
        {selectedAlan && (
          <div className="space-y-4">
            <div className="aspect-video bg-gradient-to-br from-indigo-600/20 to-purple-600/20 rounded-xl flex items-center justify-center text-8xl">
              {getResimPlaceholder(selectedAlan.resim)}
            </div>
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedAlan.ad}</h3>
                <p className="text-gray-400">{selectedAlan.site}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kapasite</div><div className="font-medium text-white">{selectedAlan.kapasite} kişi</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Çalışma Saatleri</div><div className="font-medium text-white">{selectedAlan.acilis} - {selectedAlan.kapanis}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Puan</div><div className="font-medium text-white flex items-center gap-1"><Star className="w-4 h-4 text-amber-400 fill-amber-400" /> {selectedAlan.puan}/5.0</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Rezervasyon</div><div className="font-medium text-white">{selectedAlan.rezervasyon}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Özellikler</div>
              <div className="flex flex-wrap gap-2">
                {selectedAlan.ozellikler.map((ozellik: string, i: number) => (
                  <span key={i} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-700/50 text-gray-300">
                    {ozellik}
                  </span>
                ))}
              </div>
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
