import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Building, Calendar, TrendingUp, Users, Hammer, Wrench, CheckCircle, Clock, AlertTriangle, DollarSign, Download } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function EtaplarPage() {
  const [search, setSearch] = useState('');
  const [siteFilter, setSiteFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEtap, setSelectedEtap] = useState<any>(null);

  // İnşaat ve proje yönetimi odaklı etap verileri
  const etapData = [
    { 
      id: 1, 
      ad: '1. Etap', 
      site: 'Güneş Sitesi', 
      blokSayisi: 5, 
      birimSayisi: 120,
      durum: 'Tamamlandı',
      baslangicTarihi: '2015-01-15',
      bitisTarihi: '2016-06-30',
      teslimTarihi: '2016-07-15',
      butce: 25000000,
      harcananButce: 24800000,
      yuzde: 99,
      mudur: 'Mehmet Yılmaz',
      telefon: '0532 123 4567',
      email: 'mehmet@gunesyapı.com',
      firma: 'Güneş İnşaat',
      notlar: 'Zamanında teslim edildi, kalite yüksek',
      ozellikler: ['Havuz', 'Otopark', 'Spor Salonu', 'Çocuk Parkı'],
    },
    { 
      id: 2, 
      ad: '2. Etap', 
      site: 'Güneş Sitesi', 
      blokSayisi: 3, 
      birimSayisi: 85,
      durum: 'Devam Ediyor',
      baslangicTarihi: '2023-09-01',
      bitisTarihi: '2025-03-31',
      teslimTarihi: '2025-04-15',
      butce: 18000000,
      harcananButce: 12500000,
      yuzde: 69,
      mudur: 'Ali Demir',
      telefon: '0533 234 5678',
      email: 'ali@gunesyapı.com',
      firma: 'Güneş İnşaat',
      notlar: 'İlerleme iyi, hava koşulları etkiledi',
      ozellikler: ['Havuz', 'Güvenlik', 'Kapalı Otopark'],
    },
    { 
      id: 3, 
      ad: 'A Etap', 
      site: 'Deniz Sitesi', 
      blokSayisi: 4, 
      birimSayisi: 95,
      durum: 'Tamamlandı',
      baslangicTarihi: '2017-03-01',
      bitisTarihi: '2018-08-30',
      teslimTarihi: '2018-09-15',
      butce: 22000000,
      harcananButce: 23500000,
      yuzde: 107,
      mudur: 'Ayşe Kaya',
      telefon: '0534 345 6789',
      email: 'ayse@denizinsaat.com',
      firma: 'Deniz İnşaat',
      notlar: 'Bütçe aşıldı ama kalite mükemmel',
      ozellikler: ['Deniz Manzaralı', 'Lift', 'Jeneratör', 'Su Deposu'],
    },
    { 
      id: 4, 
      ad: 'B Etap', 
      site: 'Deniz Sitesi', 
      blokSayisi: 2, 
      birimSayisi: 48,
      durum: 'Planlama',
      baslangicTarihi: '2025-06-01',
      bitisTarihi: '2026-12-31',
      teslimTarihi: '2027-01-15',
      butce: 15000000,
      harcananButce: 0,
      yuzde: 0,
      mudur: 'Fatma Çelik',
      telefon: '0535 456 7890',
      email: 'fatma@denizinsaat.com',
      firma: 'Deniz İnşaat',
      notlar: 'İhale aşamasında, ruhsat bekleniyor',
      ozellikler: ['Akıllı Ev', 'Güneş Enerjisi', 'Elektrikli Araç Şarj'],
    },
    { 
      id: 5, 
      ad: 'Vadi Etap', 
      site: 'Orman Sitesi', 
      blokSayisi: 6, 
      birimSayisi: 180,
      durum: 'Devam Ediyor',
      baslangicTarihi: '2022-05-01',
      bitisTarihi: '2024-10-31',
      teslimTarihi: '2024-11-15',
      butce: 35000000,
      harcananButce: 28000000,
      yuzde: 80,
      mudur: 'Hasan Öztürk',
      telefon: '0536 567 8901',
      email: 'hasan@ormaninsaat.com',
      firma: 'Orman İnşaat',
      notlar: 'Pandemi gecikmeleri telafi ediliyor',
      ozellikler: ['Tenis Kortu', 'SPA', 'Gym', 'Yürüyüş Yolu'],
    },
    { 
      id: 6, 
      ad: 'Park Etap', 
      site: 'Yıldız Residence', 
      blokSayisi: 2, 
      birimSayisi: 64,
      durum: 'Duraklatıldı',
      baslangicTarihi: '2021-08-01',
      bitisTarihi: '2023-02-28',
      teslimTarihi: '2023-03-15',
      butce: 12000000,
      harcananButce: 8500000,
      yuzde: 71,
      mudur: 'Zeynep Şahin',
      telefon: '0537 678 9012',
      email: 'zeynep@yıldızinsaat.com',
      firma: 'Yıldız İnşaat',
      notlar: 'Mali sorunlar nedeniyle durduruldu',
      ozellikler: ['Park Alanı', 'Oyun Alanı', 'Kafe'],
    },
  ];

  const filteredData = etapData.filter(e => {
    const matchesSearch = e.ad.toLowerCase().includes(search.toLowerCase()) ||
                         e.site.toLowerCase().includes(search.toLowerCase());
    const matchesSite = !siteFilter || e.site === siteFilter;
    const matchesDurum = !durumFilter || e.durum === durumFilter;
    return matchesSearch && matchesSite && matchesDurum;
  });

  const stats = {
    toplamEtap: etapData.length,
    tamamlandı: etapData.filter(e => e.durum === 'Tamamlandı').length,
    devamEdiyor: etapData.filter(e => e.durum === 'Devam Ediyor').length,
    planlama: etapData.filter(e => e.durum === 'Planlama').length,
    duraklatildi: etapData.filter(e => e.durum === 'Duraklatıldı').length,
    toplamButce: etapData.reduce((acc, e) => acc + e.butce, 0),
    harcananButce: etapData.reduce((acc, e) => acc + e.harcananButce, 0),
    ortalamaYuzde: Math.round(etapData.reduce((acc, e) => acc + e.yuzde, 0) / etapData.length),
  };

  const siteler = [...new Set(etapData.map(e => e.site))];
  const durumlar = ['Tamamlandı', 'Devam Ediyor', 'Planlama', 'Duraklatıldı'];

  const getDurumColor = (durum: string) => {
    switch (durum) {
      case 'Tamamlandı': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Devam Ediyor': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Planlama': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'Duraklatıldı': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getDurumIcon = (durum: string) => {
    switch (durum) {
      case 'Tamamlandı': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'Devam Ediyor': return <Clock className="w-4 h-4 text-blue-400" />;
      case 'Planlama': return <Calendar className="w-4 h-4 text-gray-400" />;
      case 'Duraklatıldı': return <AlertTriangle className="w-4 h-4 text-red-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const columns = [
    { key: 'etap', title: 'Etap' },
    { key: 'site', title: 'Site' },
    { key: 'ilerleme', title: 'İlerleme' },
    { key: 'butce', title: 'Bütçe' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(e => ({
    etap: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-semibold">
          {e.ad.substring(0, 2).toUpperCase()}
        </div>
        <div>
          <div className="font-medium text-white">{e.ad}</div>
          <div className="text-sm text-gray-500">{e.blokSayisi} blok • {e.birimSayisi} birim</div>
        </div>
      </div>
    ),
    site: (
      <div>
        <div className="font-medium text-white">{e.site}</div>
        <div className="text-sm text-gray-500">{e.firma}</div>
        <div className="text-xs text-gray-400">{e.mudur}</div>
      </div>
    ),
    ilerleme: (
      <div>
        <div className="flex items-center gap-2 mb-1">
          <div className="flex-1 bg-gray-700 rounded-full h-2 overflow-hidden">
            <div 
              className={`h-full transition-all duration-300 ${
                e.yuzde >= 100 ? 'bg-green-500' : e.yuzde >= 70 ? 'bg-blue-500' : e.yuzde >= 30 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${Math.min(e.yuzde, 100)}%` }}
            />
          </div>
          <span className="text-sm font-medium text-white">{e.yuzde}%</span>
        </div>
        <div className="text-xs text-gray-500">
          {new Date(e.baslangicTarihi).toLocaleDateString('tr-TR')} - {new Date(e.bitisTarihi).toLocaleDateString('tr-TR')}
        </div>
      </div>
    ),
    butce: (
      <div>
        <div className="font-semibold text-white">₺{(e.butce / 1000000).toFixed(1)}M</div>
        <div className="text-sm text-gray-500">Harcanan: ₺{(e.harcananButce / 1000000).toFixed(1)}M</div>
        <div className="text-xs text-gray-400">
          {e.harcananButce > e.butce ? (
            <span className="text-red-400">+{((e.harcananButce - e.butce) / e.butce * 100).toFixed(0)}%</span>
          ) : (
            <span className="text-green-400">{((e.harcananButce / e.butce) * 100).toFixed(0)}%</span>
          )}
        </div>
      </div>
    ),
    durum: (
      <div className="flex items-center gap-2">
        {getDurumIcon(e.durum)}
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDurumColor(e.durum)}`}>
          {e.durum}
        </span>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedEtap(e); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-8">
      <ModuleHero
        title="İnşaat Etapları"
        subtitle="İlerleme yüzdeleri, müteahhit takibi ve termin — gereksiz tekrar olmadan."
        accentColor="#fb923c"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<Download className="w-4 h-4" />}>
              Dışa aktar
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni Etap
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-orange-600/20 to-red-600/20 border-orange-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamEtap}</div>
          <div className="text-sm text-gray-400">Toplam Etap</div>
          <div className="text-lg font-semibold text-orange-400 mt-1">{stats.ortalamaYuzde}% ortalama</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.tamamlandı}</div>
          <div className="text-sm text-gray-400">Tamamlandı</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-blue-400">{stats.devamEdiyor}</div>
          <div className="text-sm text-gray-400">Devam Ediyor</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">₺{(stats.toplamButce / 1000000).toFixed(0)}M</div>
          <div className="text-sm text-gray-400">Toplam Bütçe</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">₺{(stats.harcananButce / 1000000).toFixed(0)}M</div>
          <div className="text-sm text-gray-400">Harcanan</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Etap veya site ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={siteFilter} onChange={(e) => setSiteFilter(e.target.value)} options={[{ value: '', label: 'Tüm Siteler' }, ...siteler.map(s => ({ value: s, label: s }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tüm Durumlar' }, ...durumlar.map(d => ({ value: d, label: d }))]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Etap Detayı" size="lg">
        {selectedEtap && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white text-2xl font-bold">
                {selectedEtap.ad.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedEtap.ad}</h3>
                <p className="text-gray-400">{selectedEtap.site} • {selectedEtap.firma}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Blok Sayısı</div><div className="font-medium text-white">{selectedEtap.blokSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Birim Sayısı</div><div className="font-medium text-white">{selectedEtap.birimSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">İlerleme</div><div className="font-medium text-white">{selectedEtap.yuzde}%</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Durum</div><div className="font-medium text-white">{selectedEtap.durum}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Başlangıç</div><div className="font-medium text-white">{new Date(selectedEtap.baslangicTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Bitiş</div><div className="font-medium text-white">{new Date(selectedEtap.bitisTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Teslim</div><div className="font-medium text-white">{new Date(selectedEtap.teslimTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Müdür</div><div className="font-medium text-white">{selectedEtap.mudur}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Bütçe Durumu</div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Planlanan:</span>
                  <span className="text-white font-medium">₺{selectedEtap.butce.toLocaleString('tr-TR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Harcanan:</span>
                  <span className={`font-medium ${selectedEtap.harcananButce > selectedEtap.butce ? 'text-red-400' : 'text-green-400'}`}>
                    ₺{selectedEtap.harcananButce.toLocaleString('tr-TR')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Fark:</span>
                  <span className={`font-medium ${selectedEtap.harcananButce > selectedEtap.butce ? 'text-red-400' : 'text-green-400'}`}>
                    ₺{Math.abs(selectedEtap.harcananButce - selectedEtap.butce).toLocaleString('tr-TR')}
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">İletişim</div>
              <div className="space-y-1">
                <div className="text-gray-400">{selectedEtap.telefon}</div>
                <div className="text-gray-400">{selectedEtap.email}</div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Etap Özellikleri</div>
              <div className="flex flex-wrap gap-2">
                {selectedEtap.ozellikler.map((ozellik: string, index: number) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Building className="w-3 h-3 mr-1" />
                    {ozellik}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedEtap.notlar}</div>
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
