import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, User, Home, Phone, Mail, Car, PawPrint, Users, CheckCircle, XCircle, Clock, CreditCard, Building, Globe, MapPin, Flag, Languages } from 'lucide-react';

export default function SakinlerPage() {
  const [search, setSearch] = useState('');
  const [siteFilter, setSiteFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSakin, setSelectedSakin] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Coğrafya odaklı gerçekçi sakin verileri
  const sakinData = [
    { 
      id: 1, 
      ad: 'Ali', 
      soyad: 'Veli', 
      tc: '12345678901',
      eposta: 'ali.veli@email.com',
      telefon: '+90 532 123 4567', 
      site: 'Güneş Sitesi',
      sehir: 'İstanbul',
      ulke: 'Türkiye',
      milliyet: 'Türk',
      dil: 'Türkçe',
      dogumYeri: 'Ankara',
      birim: 'A-101',
      birimTipi: 'Daire',
      girisTarihi: '01.01.2020',
      durum: 'Aktif',
      aidatDurumu: 'Düzenli',
      aracPlaka: '34 ABC 123',
      evcilHayvan: 'Golden (Köpek)',
      aileUyeleri: 3,
      sonOdeme: '05.01.2024',
      borc: 0,
      pasaport: 'U12345678',
      vizeDurumu: 'Yok'
    },
    { 
      id: 2, 
      ad: 'Fatma', 
      soyad: 'Yılmaz', 
      tc: '23456789012',
      eposta: 'fatma.yilmaz@email.com',
      telefon: '+90 533 987 6543', 
      site: 'Deniz Sitesi',
      sehir: 'İzmir',
      ulke: 'Türkiye',
      milliyet: 'Türk',
      dil: 'Türkçe',
      dogumYeri: 'İzmir',
      birim: 'B-202',
      birimTipi: 'Daire',
      girisTarihi: '15.06.2021',
      durum: 'Aktif',
      aidatDurumu: 'Düzenli',
      aracPlaka: '35 XYZ 789',
      evcilHayvan: null,
      aileUyeleri: 2,
      sonOdeme: '03.01.2024',
      borc: 0
    },
    { 
      id: 3, 
      ad: 'Mehmet', 
      soyad: 'Demir', 
      tc: '34567890123',
      eposta: 'mehmet.demir@email.com',
      telefon: '+90 534 456 7890', 
      site: 'Orman Sitesi',
      sehir: 'Ankara',
      ulke: 'Türkiye',
      milliyet: 'Türk',
      dil: 'Türkçe',
      dogumYeri: 'Sivas',
      birim: 'C-305',
      birimTipi: 'Dubleks',
      girisTarihi: '20.09.2019',
      durum: 'Aktif',
      aidatDurumu: 'Gecikmiş',
      aracPlaka: '06 DEF 456',
      evcilHayvan: 'Tekir (Kedi)',
      aileUyeleri: 4,
      sonOdeme: '20.12.2023',
      borc: 1500,
      pasaport: 'U23456789',
      vizeDurumu: 'Yok'
    },
    { 
      id: 4, 
      ad: 'John', 
      soyad: 'Smith', 
      tc: null,
      eposta: 'john.smith@email.com',
      telefon: '+1 555 123 4567', 
      site: 'Güneş Sitesi',
      sehir: 'İstanbul',
      ulke: 'Amerika Birleşik Devletleri',
      milliyet: 'Amerikan',
      dil: 'İngilizce',
      dogumYeri: 'New York',
      birim: 'A-205',
      birimTipi: 'Daire',
      girisTarihi: '10.03.2022',
      durum: 'Aktif',
      aidatDurumu: 'Düzenli',
      aracPlaka: 'Diplomatik Plaka',
      evcilHayvan: 'Siamese Cat',
      aileUyeleri: 1,
      sonOdeme: '04.01.2024',
      borc: 0,
      pasaport: 'A123456789',
      vizeDurumu: 'İkamet İzni'
    },
    { 
      id: 5, 
      ad: 'Marie', 
      soyad: 'Dubois', 
      tc: null,
      eposta: 'marie.dubois@email.com',
      telefon: '+33 6 123 45678', 
      site: 'Yıldız Residence',
      sehir: 'İstanbul',
      ulke: 'Fransa',
      milliyet: 'Fransız',
      dil: 'Fransızca',
      dogumYeri: 'Paris',
      birim: 'D-501',
      birimTipi: 'Penthouse',
      girisTarihi: '01.01.2023',
      durum: 'Aktif',
      aidatDurumu: 'Bekliyor',
      aracPlaka: '34 JKL 321',
      evcilHayvan: 'Muhabbet Kuşu',
      aileUyeleri: 2,
      sonOdeme: '15.12.2023',
      borc: 750
    },
    { 
      id: 6, 
      ad: 'Hans', 
      soyad: 'Müller', 
      tc: null,
      eposta: 'hans.muller@email.com',
      telefon: '+49 171 123 4567', 
      site: 'Ege Park',
      sehir: 'İzmir',
      ulke: 'Almanya',
      milliyet: 'Alman',
      dil: 'Almanca',
      dogumYeri: 'Berlin',
      birim: 'E-102',
      birimTipi: 'Villa',
      girisTarihi: '15.07.2020',
      durum: 'Aktif',
      aidatDurumu: 'Düzenli',
      aracPlaka: '35 ABC 999',
      evcilHayvan: 'German Shepherd',
      aileUyeleri: 3,
      sonOdeme: '02.01.2024',
      borc: 0,
      pasaport: 'C987654321',
      vizeDurumu: 'İkamet İzni'
    },
    { 
      id: 7, 
      ad: 'Li', 
      soyad: 'Wei', 
      tc: null,
      eposta: 'li.wei@email.com',
      telefon: '+86 138 1234 5678', 
      site: 'Güneş Sitesi',
      sehir: 'İstanbul',
      ulke: 'Çin',
      milliyet: 'Çinli',
      dil: 'Çince',
      dogumYeri: 'Shanghai',
      birim: 'A-305',
      birimTipi: 'Daire',
      girisTarihi: '20.11.2021',
      durum: 'Aktif',
      aidatDurumu: 'Düzenli',
      aracPlaka: '34 XYZ 111',
      evcilHayvan: null,
      aileUyeleri: 2,
      sonOdeme: '06.01.2024',
      borc: 0,
      pasaport: 'P123456789',
      vizeDurumu: 'Çalışma İzni'
    },
    { 
      id: 8, 
      ad: 'Anna', 
      soyad: 'Jansen', 
      tc: null,
      eposta: 'anna.jansen@email.com',
      telefon: '+31 6 123 45678', 
      site: 'Deniz Sitesi',
      sehir: 'Antalya',
      ulke: 'Hollanda',
      milliyet: 'Hollandalı',
      dil: 'Felemenkçe',
      dogumYeri: 'Amsterdam',
      birim: 'B-105',
      birimTipi: 'Daire',
      girisTarihi: '01.05.2023',
      durum: 'Aktif',
      aidatDurumu: 'Düzenli',
      aracPlaka: '07 DEF 888',
      evcilHayvan: 'Ragdoll Cat',
      aileUyeleri: 1,
      sonOdeme: '08.01.2024',
      borc: 0,
      pasaport: 'N987654321',
      vizeDurumu: 'İkamet İzni'
    },
    { 
      id: 9, 
      ad: 'Ivan', 
      soyad: 'Petrov', 
      tc: null,
      eposta: 'ivan.petrov@email.com',
      telefon: '+7 916 123 4567', 
      site: 'Orman Sitesi',
      sehir: 'Ankara',
      ulke: 'Rusya',
      milliyet: 'Rus',
      dil: 'Rusça',
      dogumYeri: 'Moskova',
      birim: 'C-201',
      birimTipi: 'Daire',
      girisTarihi: '10.09.2022',
      durum: 'Aktif',
      aidatDurumu: 'Gecikmiş',
      aracPlaka: '06 GHI 777',
      evcilHayvan: null,
      aileUyeleri: 2,
      sonOdeme: '25.12.2023',
      borc: 1200,
      pasaport: 'R123456789',
      vizeDurumu: 'İkamet İzni'
    },
    { 
      id: 10, 
      ad: 'Zeynep', 
      soyad: 'Çelik', 
      tc: '67890123456',
      eposta: 'zeynep.celik@email.com',
      telefon: '+90 537 345 6789', 
      site: 'Ege Park',
      sehir: 'İzmir',
      ulke: 'Türkiye',
      milliyet: 'Türk',
      dil: 'Türkçe',
      dogumYeri: 'İzmir',
      birim: 'E-103',
      birimTipi: 'Villa',
      girisTarihi: '15.07.2020',
      durum: 'Pasif',
      aidatDurumu: 'Düzenli',
      aracPlaka: '35 MNO 654',
      evcilHayvan: 'Golden (Köpek)',
      aileUyeleri: 3,
      sonOdeme: '02.01.2024',
      borc: 0,
      pasaport: 'U34567890',
      vizeDurumu: 'Yok'
    },
    { 
      id: 11, 
      ad: 'Elif', 
      soyad: 'Koç', 
      tc: '89012345678',
      eposta: 'elif.koc@email.com',
      telefon: '+90 539 567 8901', 
      site: 'Deniz Sitesi',
      sehir: 'Bursa',
      ulke: 'Türkiye',
      milliyet: 'Türk',
      dil: 'Türkçe',
      dogumYeri: 'Bursa',
      birim: 'B-105',
      birimTipi: 'Daire',
      girisTarihi: '05.02.2022',
      durum: 'Aktif',
      aidatDurumu: 'Düzenli',
      aracPlaka: '16 STU 543',
      evcilHayvan: 'Tekir (Kedi)',
      aileUyeleri: 2,
      sonOdeme: '08.01.2024',
      borc: 0,
      pasaport: 'U45678901',
      vizeDurumu: 'Yok'
    },
  ];

  // Filtreleme
  const filteredData = sakinData.filter(sakin => {
    const matchesSearch = sakin.ad.toLowerCase().includes(search.toLowerCase()) ||
                         sakin.soyad.toLowerCase().includes(search.toLowerCase()) ||
                         sakin.birim.toLowerCase().includes(search.toLowerCase()) ||
                         sakin.telefon.includes(search);
    const matchesSite = !siteFilter || sakin.site === siteFilter;
    const matchesDurum = !durumFilter || sakin.durum === durumFilter;
    return matchesSearch && matchesSite && matchesDurum;
  });

  // Pagination
  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplam: sakinData.length,
    aktif: sakinData.filter(s => s.durum === 'Aktif').length,
    pasif: sakinData.filter(s => s.durum === 'Pasif').length,
    duzenli: sakinData.filter(s => s.aidatDurumu === 'Düzenli').length,
    gecikmis: sakinData.filter(s => s.aidatDurumu === 'Gecikmiş').length,
    toplamBorc: sakinData.reduce((acc, s) => acc + s.borc, 0),
  };

  const siteler = [...new Set(sakinData.map(s => s.site))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'sakin', title: 'Sakin' },
    { key: 'birim', title: 'Birim' },
    { key: 'iletisim', title: 'İletişim' },
    { key: 'aidat', title: 'Aidat Durumu' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(sakin => ({
    ...sakin,
    sakin: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-semibold">
          {sakin.ad[0]}{sakin.soyad[0]}
        </div>
        <div>
          <div className="font-medium text-white">{sakin.ad} {sakin.soyad}</div>
          <div className="text-sm text-gray-500">{sakin.site} • {sakin.sehir}</div>
          <div className="text-xs text-gray-400 flex items-center gap-1"><Globe className="w-3 h-3" /> {sakin.ulke} • {sakin.milliyet}</div>
        </div>
      </div>
    ),
    birim: (
      <div>
        <div className="font-medium text-white">{sakin.birim}</div>
        <div className="text-sm text-gray-500">{sakin.birimTipi} • {sakin.dogumYeri}</div>
        <div className="text-xs text-gray-400 flex items-center gap-1"><Languages className="w-3 h-3" /> {sakin.dil}</div>
      </div>
    ),
    iletisim: (
      <div className="text-sm">
        <div className="text-gray-400">{sakin.telefon}</div>
        <div className="text-gray-500">{sakin.eposta}</div>
      </div>
    ),
    aidat: (
      <div className="flex flex-col gap-1">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
            sakin.aidatDurumu === 'Düzenli' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
            sakin.aidatDurumu === 'Gecikmiş' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
            'bg-amber-500/20 text-amber-400 border-amber-500/30'
          }`}>
          {sakin.aidatDurumu === 'Düzenli' ? <CheckCircle className="w-3 h-3 mr-1" /> :
           sakin.aidatDurumu === 'Gecikmiş' ? <XCircle className="w-3 h-3 mr-1" /> :
           <Clock className="w-3 h-3 mr-1" />}
          {sakin.aidatDurumu}
        </span>
        {sakin.borc > 0 && (
          <span className="text-xs text-red-400">{sakin.borc.toLocaleString('tr-TR')} ₺ borç</span>
        )}
      </div>
    ),
    durum: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        sakin.durum === 'Aktif' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
      }`}>
        {sakin.durum}
      </span>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedSakin(sakin); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-red-400">
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      {/* Başlık ve İstatistikler */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Sakin Yönetimi</h1>
          <p className="text-gray-400 mt-1">Site sakinlerini ve bilgilerini yönetin</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Dışa Aktar
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Sakin
          </Button>
        </div>
      </div>

      {/* İstatistik Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border-emerald-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Sakin</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.aktif}</div>
          <div className="text-sm text-gray-400">Aktif Sakin</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-blue-400">{stats.duzenli}</div>
          <div className="text-sm text-gray-400">Düzenli Ödeme</div>
        </Card>
        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="text-2xl font-bold text-red-400">{stats.toplamBorc.toLocaleString('tr-TR')} ₺</div>
          <div className="text-sm text-gray-400">Toplam Borç</div>
        </Card>
      </div>

      {/* Filtreler ve Tablo */}
      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Sakin adı, birim veya telefon ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              value={siteFilter}
              onChange={(e) => setSiteFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Siteler' },
                ...siteler.map(s => ({ value: s, label: s }))
              ]}
              className="w-48"
            />
            <Select
              value={durumFilter}
              onChange={(e) => setDurumFilter(e.target.value)}
              options={[
                { value: '', label: 'Tümü' },
                { value: 'Aktif', label: 'Aktif' },
                { value: 'Pasif', label: 'Pasif' },
              ]}
              className="w-32"
            />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>
              Filtrele
            </Button>
          </div>
        </div>

        <Table columns={columns} data={tableData} />

        {/* Pagination */}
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

      {/* Detay Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Sakin Detayları" size="lg">
        {selectedSakin && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-2xl font-semibold">
                {selectedSakin.ad[0]}{selectedSakin.soyad[0]}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-white">{selectedSakin.ad} {selectedSakin.soyad}</h3>
                <p className="text-gray-400">{selectedSakin.site} • {selectedSakin.birim}</p>
                <div className="flex gap-2 mt-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    selectedSakin.durum === 'Aktif' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                  }`}>
                    {selectedSakin.durum}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    selectedSakin.aidatDurumu === 'Düzenli' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                    selectedSakin.aidatDurumu === 'Gecikmiş' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                    'bg-amber-500/20 text-amber-400 border-amber-500/30'
                  }`}>
                    {selectedSakin.aidatDurumu}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-white mb-3">Kişisel Bilgiler</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-500">TC:</span>
                    <span className="text-white">{selectedSakin.tc}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-500">E-posta:</span>
                    <span className="text-white">{selectedSakin.eposta}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-500">Telefon:</span>
                    <span className="text-white">{selectedSakin.telefon}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Home className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-500">Giriş Tarihi:</span>
                    <span className="text-white">{selectedSakin.girisTarihi}</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-white mb-3">Birim Bilgileri</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <Building className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-500">Site:</span>
                    <span className="text-white">{selectedSakin.site}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Home className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-500">Birim:</span>
                    <span className="text-white">{selectedSakin.birim} ({selectedSakin.birimTipi})</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-500">Aile Üyeleri:</span>
                    <span className="text-white">{selectedSakin.aileUyeleri} kişi</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Car className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-500">Araç:</span>
                    <span className="text-white">{selectedSakin.aracPlaka || 'Yok'}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <PawPrint className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-500">Evcil Hayvan:</span>
                    <span className="text-white">{selectedSakin.evcilHayvan || 'Yok'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4">
              <h4 className="font-medium text-white mb-3 flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                Finansal Durum
              </h4>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-sm text-gray-500">Son Ödeme</div>
                  <div className="font-medium text-white">{selectedSakin.sonOdeme}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Borç</div>
                  <div className={`font-medium ${selectedSakin.borc > 0 ? 'text-red-400' : 'text-green-400'}`}>
                    {selectedSakin.borc.toLocaleString('tr-TR')} ₺
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Aidat Durumu</div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border mt-1 ${
                    selectedSakin.aidatDurumu === 'Düzenli' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                    selectedSakin.aidatDurumu === 'Gecikmiş' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                    'bg-amber-500/20 text-amber-400 border-amber-500/30'
                  }`}>
                    {selectedSakin.aidatDurumu}
                  </span>
                </div>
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
