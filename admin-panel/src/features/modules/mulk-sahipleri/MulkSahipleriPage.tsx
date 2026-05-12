import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Home, Users, Calendar, DollarSign, TrendingUp, Building, MapPin, Phone, Mail, Briefcase, Award, Target, PieChart, BarChart3, Download } from 'lucide-react';
import { ModuleHero } from '../_shared/ModuleHero';

export default function MulkSahipleriPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSahip, setSelectedSahip] = useState<any>(null);

  // Yatırım portföyü ve mülk yönetimi odaklı mülk sahibi verileri
  const mulkSahibiData = [
    { 
      id: 1, 
      ad: 'Ali', 
      soyad: 'Veli',
      tcKimlik: '12345678901',
      telefon: '0532 123 4567',
      email: 'ali.veli@invest.com',
      adres: 'Nişantaşı, İstanbul',
      kayitTarihi: '2020-01-15',
      durum: 'Aktif',
      mulkSayisi: 5,
      toplamDeger: 8500000,
      yillikGelir: 1020000,
      yatirimTipi: 'Bireysel',
      portfoyYuzdesi: 12.5,
      mulkler: [
        { birim: 'A-101', site: 'Güneş Sitesi', deger: 1500000, kira: 8500, tip: '2+1 Daire' },
        { birim: 'B-203', site: 'Güneş Sitesi', deger: 1800000, kira: 12000, tip: '3+1 Daire' },
        { birim: 'C-401', site: 'Deniz Sitesi', deger: 2500000, kira: 15000, tip: '4+1 Daire' },
        { birim: 'D-102', site: 'Deniz Sitesi', deger: 1200000, kira: 7500, tip: '1+1 Stüdyo' },
        { birim: 'E-301', site: 'Orman Sitesi', deger: 1500000, kira: 10000, tip: '2+1 Daire' },
      ],
      notlar: 'Düzenli yatırım, portföy çeşitliliği yüksek',
    },
    { 
      id: 2, 
      ad: 'Fatma', 
      soyad: 'Yılmaz',
      tcKimlik: '98765432109',
      telefon: '0533 234 5678',
      email: 'fatma.yilmaz@invest.com',
      adres: 'Beşiktaş, İstanbul',
      kayitTarihi: '2019-03-20',
      durum: 'Aktif',
      mulkSayisi: 3,
      toplamDeger: 4200000,
      yillikGelir: 504000,
      yatirimTipi: 'Bireysel',
      portfoyYuzdesi: 6.2,
      mulkler: [
        { birim: 'A-201', site: 'Güneş Sitesi', deger: 1200000, kira: 7500, tip: '1+1 Stüdyo' },
        { birim: 'B-402', site: 'Güneş Sitesi', deger: 2000000, kira: 12000, tip: '3+1 Daire' },
        { birim: 'C-503', site: 'Deniz Sitesi', deger: 1000000, kira: 6000, tip: '1+1 Stüdyo' },
      ],
      notlar: 'Uzun vadeli yatırımcı',
    },
    { 
      id: 3, 
      ad: 'Hasan', 
      soyad: 'Demir',
      tcKimlik: '45678901234',
      telefon: '0534 345 6789',
      email: 'hasan.demir@corporate.com',
      adres: 'Levent, İstanbul',
      kayitTarihi: '2018-06-10',
      durum: 'Aktif',
      mulkSayisi: 8,
      toplamDeger: 15000000,
      yillikGelir: 1800000,
      yatirimTipi: 'Kurumsal',
      portfoyYuzdesi: 22.1,
      mulkler: [
        { birim: 'A-301', site: 'Güneş Sitesi', deger: 1800000, kira: 12000, tip: '3+1 Daire' },
        { birim: 'B-501', site: 'Güneş Sitesi', deger: 2200000, kira: 15000, tip: '4+1 Daire' },
        { birim: 'C-601', site: 'Deniz Sitesi', deger: 2500000, kira: 18000, tip: 'Penthouse' },
        { birim: 'D-201', site: 'Deniz Sitesi', deger: 1500000, kira: 10000, tip: '2+1 Daire' },
        { birim: 'E-401', site: 'Orman Sitesi', deger: 1200000, kira: 7500, tip: '1+1 Stüdyo' },
        { birim: 'F-301', site: 'Orman Sitesi', deger: 2000000, kira: 12000, tip: '3+1 Daire' },
        { birim: 'G-401', site: 'Yıldız Residence', deger: 1800000, kira: 10000, tip: '2+1 Daire' },
        { birim: 'H-501', site: 'Yıldız Residence', deger: 2000000, kira: 12000, tip: '3+1 Daire' },
      ],
      notlar: 'Kurumsal yatırımcı, büyük portföy',
    },
    { 
      id: 4, 
      ad: 'Ayşe', 
      soyad: 'Kaya',
      tcKimlik: '56789012345',
      telefon: '0535 456 7890',
      email: 'ayse.kaya@invest.com',
      adres: 'Kadıköy, İstanbul',
      kayitTarihi: '2021-02-28',
      durum: 'Aktif',
      mulkSayisi: 2,
      toplamDeger: 2800000,
      yillikGelir: 336000,
      yatirimTipi: 'Bireysel',
      portfoyYuzdesi: 4.1,
      mulkler: [
        { birim: 'A-401', site: 'Güneş Sitesi', deger: 1500000, kira: 10000, tip: '2+1 Daire' },
        { birim: 'B-601', site: 'Güneş Sitesi', deger: 1300000, kira: 8000, tip: '2+1 Daire' },
      ],
      notlar: 'Yeni yatırımcı, potansiyeli yüksek',
    },
    { 
      id: 5, 
      ad: 'Mehmet', 
      soyad: 'Öztürk',
      tcKimlik: '67890123456',
      telefon: '0536 567 8901',
      email: 'mehmet.ozturk@realestate.com',
      adres: 'Üsküdar, İstanbul',
      kayitTarihi: '2017-09-15',
      durum: 'Aktif',
      mulkSayisi: 12,
      toplamDeger: 22000000,
      yillikGelir: 2640000,
      yatirimTipi: 'Profesyonel',
      portfoyYuzdesi: 32.4,
      mulkler: [
        { birim: 'A-501', site: 'Güneş Sitesi', deger: 2000000, kira: 12000, tip: '3+1 Daire' },
        { birim: 'B-701', site: 'Güneş Sitesi', deger: 1800000, kira: 10000, tip: '2+1 Daire' },
        { birim: 'C-701', site: 'Deniz Sitesi', deger: 2500000, kira: 15000, tip: '4+1 Daire' },
        { birim: 'D-301', site: 'Deniz Sitesi', deger: 1500000, kira: 9000, tip: '2+1 Daire' },
        { birim: 'E-501', site: 'Orman Sitesi', deger: 1200000, kira: 7500, tip: '1+1 Stüdyo' },
        { birim: 'F-401', site: 'Orman Sitesi', deger: 2000000, kira: 12000, tip: '3+1 Daire' },
        { birim: 'G-501', site: 'Yıldız Residence', deger: 2200000, kira: 13000, tip: '3+1 Daire' },
        { birim: 'H-601', site: 'Yıldız Residence', deger: 1800000, kira: 10000, tip: '2+1 Daire' },
        { birim: 'I-301', site: 'Vadi Residence', deger: 2500000, kira: 18000, tip: '4+1 Daire' },
        { birim: 'J-401', site: 'Vadi Residence', deger: 2000000, kira: 12000, tip: '3+1 Daire' },
        { birim: 'K-201', site: 'Vadi Residence', deger: 1500000, kira: 9000, tip: '2+1 Daire' },
        { birim: 'L-301', site: 'Vadi Residence', deger: 1500000, kira: 8000, tip: '2+1 Daire' },
      ],
      notlar: 'Profesyonel yatırımcı, en büyük portföy',
    },
    { 
      id: 6, 
      ad: 'Zeynep', 
      soyad: 'Şahin',
      tcKimlik: '78901234567',
      telefon: '0537 678 9012',
      email: 'zeynep.sahin@invest.com',
      adres: 'Beykoz, İstanbul',
      kayitTarihi: '2020-07-12',
      durum: 'Pasif',
      mulkSayisi: 1,
      toplamDeger: 1200000,
      yillikGelir: 0,
      yatirimTipi: 'Bireysel',
      portfoyYuzdesi: 1.8,
      mulkler: [
        { birim: 'A-601', site: 'Güneş Sitesi', deger: 1200000, kira: 7500, tip: '1+1 Stüdyo' },
      ],
      notlar: 'Mülk sattı, pasif durumda',
    },
    { 
      id: 7, 
      ad: 'Mustafa', 
      soyad: 'Yılmaz',
      tcKimlik: '89012345678',
      telefon: '0538 789 0123',
      email: 'mustafa.yilmaz@corporate.com',
      adres: 'Şişli, İstanbul',
      kayitTarihi: '2019-11-05',
      durum: 'Aktif',
      mulkSayisi: 4,
      toplamDeger: 6800000,
      yillikGelir: 816000,
      yatirimTipi: 'Kurumsal',
      portfoyYuzdesi: 10.0,
      mulkler: [
        { birim: 'A-701', site: 'Güneş Sitesi', deger: 1800000, kira: 12000, tip: '3+1 Daire' },
        { birim: 'B-801', site: 'Güneş Sitesi', deger: 2000000, kira: 15000, tip: '4+1 Daire' },
        { birim: 'C-801', site: 'Deniz Sitesi', deger: 1500000, kira: 9000, tip: '2+1 Daire' },
        { birim: 'D-401', site: 'Deniz Sitesi', deger: 1500000, kira: 9000, tip: '2+1 Daire' },
      ],
      notlar: 'Kurumsal yatırımcı, stabil portföy',
    },
    { 
      id: 8, 
      ad: 'Elif', 
      soyad: 'Demir',
      tcKimlik: '90123456789',
      telefon: '0539 890 1234',
      email: 'elif.demir@invest.com',
      adres: 'Ataşehir, İstanbul',
      kayitTarihi: '2021-05-20',
      durum: 'Aktif',
      mulkSayisi: 6,
      toplamDeger: 7500000,
      yillikGelir: 900000,
      yatirimTipi: 'Bireysel',
      portfoyYuzdesi: 11.0,
      mulkler: [
        { birim: 'A-801', site: 'Güneş Sitesi', deger: 1200000, kira: 7500, tip: '1+1 Stüdyo' },
        { birim: 'B-901', site: 'Güneş Sitesi', deger: 1500000, kira: 10000, tip: '2+1 Daire' },
        { birim: 'C-901', site: 'Deniz Sitesi', deger: 1800000, kira: 12000, tip: '3+1 Daire' },
        { birim: 'D-501', site: 'Deniz Sitesi', deger: 1500000, kira: 9000, tip: '2+1 Daire' },
        { birim: 'E-601', site: 'Orman Sitesi', deger: 1000000, kira: 6000, tip: '1+1 Stüdyo' },
        { birim: 'F-501', site: 'Orman Sitesi', deger: 500000, kira: 4500, tip: 'Dükkan' },
      ],
      notlar: 'Çeşitli mülk tipleri, dengeli portföy',
    },
  ];

  const filteredData = mulkSahibiData.filter(m => {
    const matchesSearch = m.ad.toLowerCase().includes(search.toLowerCase()) ||
                         m.soyad.toLowerCase().includes(search.toLowerCase()) ||
                         m.email.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || m.durum === durumFilter;
    const matchesTip = !tipFilter || m.yatirimTipi === tipFilter;
    return matchesSearch && matchesDurum && matchesTip;
  });

  const stats = {
    toplamSahip: mulkSahibiData.length,
    aktif: mulkSahibiData.filter(m => m.durum === 'Aktif').length,
    pasif: mulkSahibiData.filter(m => m.durum === 'Pasif').length,
    bireysel: mulkSahibiData.filter(m => m.yatirimTipi === 'Bireysel').length,
    kurumsal: mulkSahibiData.filter(m => m.yatirimTipi === 'Kurumsal').length,
    profesyonel: mulkSahibiData.filter(m => m.yatirimTipi === 'Profesyonel').length,
    toplamMulk: mulkSahibiData.reduce((acc, m) => acc + m.mulkSayisi, 0),
    toplamDeger: mulkSahibiData.reduce((acc, m) => acc + m.toplamDeger, 0),
    yillikGelir: mulkSahibiData.reduce((acc, m) => acc + m.yillikGelir, 0),
  };

  const durumlar = ['Aktif', 'Pasif'];
  const yatirimTipleri = [...new Set(mulkSahibiData.map(m => m.yatirimTipi))];

  const getDurumColor = (durum: string) => {
    switch (durum) {
      case 'Aktif': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Pasif': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getYatirimTipiColor = (tip: string) => {
    switch (tip) {
      case 'Bireysel': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Kurumsal': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Profesyonel': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getYatirimTipiIcon = (tip: string) => {
    switch (tip) {
      case 'Bireysel': return <Users className="w-4 h-4 text-blue-400" />;
      case 'Kurumsal': return <Building className="w-4 h-4 text-purple-400" />;
      case 'Profesyonel': return <Briefcase className="w-4 h-4 text-amber-400" />;
      default: return <Users className="w-4 h-4 text-gray-400" />;
    }
  };

  const columns = [
    { key: 'sahip', title: 'Mülk Sahibi' },
    { key: 'iletisim', title: 'İletişim' },
    { key: 'portfoy', title: 'Portföy' },
    { key: 'yatirim', title: 'Yatırım' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(m => ({
    sahip: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
          {m.ad.substring(0, 1)}{m.soyad.substring(0, 1)}
        </div>
        <div>
          <div className="font-medium text-white">{m.ad} {m.soyad}</div>
          <div className="text-sm text-gray-500">TC: {m.tcKimlik}</div>
          <div className="text-xs text-gray-400">{m.adres}</div>
        </div>
      </div>
    ),
    iletisim: (
      <div>
        <div className="text-sm text-gray-400 flex items-center gap-1"><Phone className="w-3 h-3" /> {m.telefon}</div>
        <div className="text-sm text-gray-400 flex items-center gap-1"><Mail className="w-3 h-3" /> {m.email}</div>
        <div className="text-xs text-gray-500">Kayıt: {new Date(m.kayitTarihi).toLocaleDateString('tr-TR')}</div>
      </div>
    ),
    portfoy: (
      <div>
        <div className="font-semibold text-white">{m.mulkSayisi} Mülk</div>
        <div className="text-sm text-gray-500">₺{(m.toplamDeger / 1000000).toFixed(1)}M</div>
        <div className="text-xs text-gray-400">Yıllık: ₺{(m.yillikGelir / 1000000).toFixed(1)}M</div>
      </div>
    ),
    yatirim: (
      <div>
        <div className="flex items-center gap-2 mb-1">
          {getYatirimTipiIcon(m.yatirimTipi)}
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getYatirimTipiColor(m.yatirimTipi)}`}>
            {m.yatirimTipi}
          </span>
        </div>
        <div className="text-xs text-gray-500">Portföy: %{m.portfoyYuzdesi}</div>
      </div>
    ),
    durum: (
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${m.durum === 'Aktif' ? 'bg-green-400' : 'bg-red-400'}`} />
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDurumColor(m.durum)}`}>
          {m.durum}
        </span>
      </div>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedSahip(m); setIsModalOpen(true); }}>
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
        title="Mülk Sahipleri"
        subtitle="Portföy özeti, birim dağılımı ve iletişim — bilgi yoğunluğunu düşük tuttuk."
        accentColor="#a78bfa"
        actions={
          <>
            <Button variant="secondary" type="button" leftIcon={<Download className="w-4 h-4" />}>
              Dışa aktar
            </Button>
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              Yeni Sahip
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplamSahip}</div>
          <div className="text-sm text-gray-400">Toplam Sahip</div>
          <div className="text-lg font-semibold text-indigo-400 mt-1">{stats.toplamMulk} mülk</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">₺{(stats.toplamDeger / 1000000).toFixed(1)}M</div>
          <div className="text-sm text-gray-400">Toplam Değer</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-blue-400">₺{(stats.yillikGelir / 1000000).toFixed(1)}M</div>
          <div className="text-sm text-gray-400">Yıllık Gelir</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.kurumsal}</div>
          <div className="text-sm text-gray-400">Kurumsal</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.profesyonel}</div>
          <div className="text-sm text-gray-400">Profesyonel</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Mülk sahibi ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={tipFilter} onChange={(e) => setTipFilter(e.target.value)} options={[{ value: '', label: 'Tüm Tipler' }, ...yatirimTipleri.map(t => ({ value: t, label: t }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tüm Durumlar' }, ...durumlar.map(d => ({ value: d, label: d }))]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Mülk Sahibi Detayı" size="lg">
        {selectedSahip && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                {selectedSahip.ad.substring(0, 1)}{selectedSahip.soyad.substring(0, 1)}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedSahip.ad} {selectedSahip.soyad}</h3>
                <p className="text-gray-400">{selectedSahip.yatirimTipi} • {selectedSahip.mulkSayisi} mülk</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">TC Kimlik</div><div className="font-medium text-white">{selectedSahip.tcKimlik}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Telefon</div><div className="font-medium text-white">{selectedSahip.telefon}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Email</div><div className="font-medium text-white">{selectedSahip.email}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Durum</div><div className="font-medium text-white">{selectedSahip.durum}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Adres</div><div className="font-medium text-white">{selectedSahip.adres}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Kayıt Tarihi</div><div className="font-medium text-white">{new Date(selectedSahip.kayitTarihi).toLocaleDateString('tr-TR')}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Mülk Sayısı</div><div className="font-medium text-white">{selectedSahip.mulkSayisi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Portföy %</div><div className="font-medium text-white">{selectedSahip.portfoyYuzdesi}%</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Portföy Değeri</div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Toplam Değer:</span>
                  <span className="text-white font-medium">₺{selectedSahip.toplamDeger.toLocaleString('tr-TR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Yıllık Gelir:</span>
                  <span className="text-green-400 font-medium">₺{selectedSahip.yillikGelir.toLocaleString('tr-TR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Yıllık Getiri:</span>
                  <span className="text-blue-400 font-medium">{((selectedSahip.yillikGelir / selectedSahip.toplamDeger) * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Mülkleri</div>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {selectedSahip.mulkler.map((mulk: any, index: number) => (
                  <div key={index} className="flex justify-between items-center p-2 bg-gray-700/50 rounded">
                    <div>
                      <div className="font-medium text-white">{mulk.birim}</div>
                      <div className="text-sm text-gray-400">{mulk.site} • {mulk.tip}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-white">₺{mulk.deger.toLocaleString('tr-TR')}</div>
                      <div className="text-sm text-green-400">₺{mulk.kira.toLocaleString('tr-TR')}/ay</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedSahip.notlar}</div>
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
