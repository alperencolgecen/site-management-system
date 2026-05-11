import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, MapPin, Building, Users, Home, Grid3X3, List, Globe, Flag } from 'lucide-react';

export default function SitelerPage() {
  const [search, setSearch] = useState('');
  const [sehirFilter, setSehirFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSite, setSelectedSite] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Coğrafya odaklı zengin site verileri
  const siteData = [
    { 
      id: 1, 
      ad: 'Güneş Sitesi', 
      adres: 'Caddebostan Mah. Atatürk Cad. No:145', 
      sehir: 'İstanbul', 
      ilce: 'Kadıköy',
      bolge: 'Marmara',
      postaKodu: '34728',
      durum: 'Aktif',
      toplamBirim: 120,
      toplamSakin: 350,
      etapSayisi: 3,
      blokSayisi: 8,
      yonetici: 'Ahmet Yılmaz',
      telefon: '0216 123 4567',
      email: 'info@gunessitesi.com',
      acilisTarihi: '2015-06-01',
      ozellikler: ['Havuz', 'Spor Salonu', 'Otopark', 'Güvenlik'],
      aylikAidat: '500₺',
      dolulukOrani: 95
    },
    { 
      id: 2, 
      ad: 'Deniz Sitesi', 
      adres: 'Mavişehir Mah. Cumhuriyet Bulvarı No:78', 
      sehir: 'İzmir', 
      ilce: 'Karşıyaka',
      bolge: 'Ege',
      postaKodu: '35590',
      durum: 'Aktif',
      toplamBirim: 85,
      toplamSakin: 220,
      etapSayisi: 2,
      blokSayisi: 5,
      yonetici: 'Ayşe Demir',
      telefon: '0232 987 6543',
      email: 'info@denizsitesi.com',
      acilisTarihi: '2018-03-15',
      ozellikler: ['Havuz', 'Çocuk Parkı', 'Otopark', 'Güvenlik'],
      aylikAidat: '400₺',
      dolulukOrani: 88
    },
    { 
      id: 3, 
      ad: 'Orman Sitesi', 
      adres: 'Çankaya Mah. İstiklal Cad. No:42', 
      sehir: 'Ankara', 
      ilce: 'Çankaya',
      bolge: 'İç Anadolu',
      postaKodu: '06680',
      durum: 'Aktif',
      toplamBirim: 200,
      toplamSakin: 580,
      etapSayisi: 5,
      blokSayisi: 12,
      yonetici: 'Mehmet Kaya',
      telefon: '0312 456 7890',
      email: 'info@ormansitesi.com',
      acilisTarihi: '2012-09-20',
      ozellikler: ['Havuz', 'Spor Salonu', 'Tenis Kortu', 'Otopark', 'Güvenlik', 'Kapıcı'],
      aylikAidat: '600₺',
      dolulukOrani: 92
    },
    { 
      id: 4, 
      ad: 'Yıldız Residence', 
      adres: 'Kıbrıs Mah. Şehit Er Cad. No:88', 
      sehir: 'Antalya', 
      ilce: 'Muratpaşa',
      bolge: 'Akdeniz',
      postaKodu: '07050',
      durum: 'Aktif',
      toplamBirim: 150,
      toplamSakin: 420,
      etapSayisi: 4,
      blokSayisi: 6,
      yonetici: 'Fatma Öztürk',
      telefon: '0242 321 9876',
      email: 'info@yildizresidence.com',
      acilisTarihi: '2020-01-15',
      ozellikler: ['Havuz', 'SPA', 'Gym', 'Otopark', 'Güvenlik', 'Kapalı Havuz'],
      aylikAidat: '750₺',
      dolulukOrani: 98
    },
    { 
      id: 5, 
      ad: 'Ege Park', 
      adres: 'Alsancak Mah. Kordonboyu Cad. No:125', 
      sehir: 'İzmir', 
      ilce: 'Konak',
      bolge: 'Ege',
      postaKodu: '35210',
      durum: 'Aktif',
      toplamBirim: 95,
      toplamSakin: 280,
      etapSayisi: 2,
      blokSayisi: 4,
      yonetici: 'Ali Veli',
      telefon: '0232 456 3210',
      email: 'info@egepark.com',
      acilisTarihi: '2019-05-20',
      ozellikler: ['Havuz', 'Tenis Kortu', 'Otopark', 'Güvenlik', 'Kafe'],
      aylikAidat: '550₺',
      dolulukOrani: 91
    },
    { 
      id: 6, 
      ad: 'Bursa Vadi Sitesi', 
      adres: 'Osmangazi Mah. Ankara Yolu No:245', 
      sehir: 'Bursa', 
      ilce: 'Osmangazi',
      bolge: 'Marmara',
      postaKodu: '16140',
      durum: 'Aktif',
      toplamBirim: 180,
      toplamSakin: 520,
      etapSayisi: 3,
      blokSayisi: 9,
      yonetici: 'Hasan Demir',
      telefon: '0224 789 0123',
      email: 'info@bursavadi.com',
      acilisTarihi: '2017-08-10',
      ozellikler: ['Havuz', 'Spor Salonu', 'Squash', 'Otopark', 'Güvenlik', 'Çocuk Oyun Alanı'],
      aylikAidat: '450₺',
      dolulukOrani: 87
    },
    { 
      id: 7, 
      ad: 'Trabzon Hill', 
      adres: 'Yomra Mah. Sürmene Yolu No:67', 
      sehir: 'Trabzon', 
      ilce: 'Yomra',
      bolge: 'Karadeniz',
      postaKodu: '61700',
      durum: 'Aktif',
      toplamBirim: 75,
      toplamSakin: 210,
      etapSayisi: 2,
      blokSayisi: 3,
      yonetici: 'Ayşe Kaya',
      telefon: '0462 321 4567',
      email: 'info@trabzonhill.com',
      acilisTarihi: '2021-03-01',
      ozellikler: ['Havuz', 'Gym', 'Otopark', 'Güvenlik', 'Manzara'],
      aylikAidat: '350₺',
      dolulukOrani: 94
    },
    { 
      id: 8, 
      ad: 'Gaziantep Modern', 
      adres: 'Şehitkamil Mah. İpek Cad. No:189', 
      sehir: 'Gaziantep', 
      ilce: 'Şehitkamil',
      bolge: 'Güneydoğu Anadolu',
      postaKodu: '27090',
      durum: 'Aktif',
      toplamBirim: 110,
      toplamSakin: 340,
      etapSayisi: 3,
      blokSayisi: 5,
      yonetici: 'Mehmet Çelik',
      telefon: '0342 654 3210',
      email: 'info@gaziantepmodern.com',
      acilisTarihi: '2020-11-15',
      ozellikler: ['Havuz', 'Spor Salonu', 'Otopark', 'Güvenlik', 'Kapalı Alan'],
      aylikAidat: '400₺',
      dolulukOrani: 89
    },
    { 
      id: 4, 
      ad: 'Yıldız Residence', 
      adres: 'Bağdat Cad. No:256', 
      sehir: 'İstanbul', 
      ilce: 'Beşiktaş',
      durum: 'Aktif',
      toplamBirim: 64,
      toplamSakin: 180,
      etapSayisi: 1,
      blokSayisi: 2,
      yonetici: 'Fatma Şahin',
      telefon: '0212 345 6789',
      email: 'info@yildizresidence.com',
      acilisTarihi: '2020-01-10',
      ozellikler: ['Spor Salonu', 'Otopark', 'Güvenlik'],
      aylikAidat: '750₺',
      dolulukOrani: 98
    },
    { 
      id: 5, 
      ad: 'Bahçeşehir Villaları', 
      adres: 'Vadi Cad. No:12', 
      sehir: 'Bursa', 
      ilce: 'Nilüfer',
      durum: 'Yapım Aşamasında',
      toplamBirim: 45,
      toplamSakin: 0,
      etapSayisi: 1,
      blokSayisi: 0,
      yonetici: 'Ali Öztürk',
      telefon: '0224 234 5678',
      email: 'info@bahcesehir.com',
      acilisTarihi: '2024-12-01',
      ozellikler: ['Havuz', 'Spor Salonu', 'Otopark'],
      aylikAidat: '800₺',
      dolulukOrani: 0
    },
    { 
      id: 6, 
      ad: 'Ege Park', 
      adres: 'Sahil Bulvarı No:89', 
      sehir: 'Muğla', 
      ilce: 'Bodrum',
      durum: 'Aktif',
      toplamBirim: 150,
      toplamSakin: 420,
      etapSayisi: 4,
      blokSayisi: 10,
      yonetici: 'Zeynep Çelik',
      telefon: '0252 789 0123',
      email: 'info@egepark.com',
      acilisTarihi: '2019-05-15',
      ozellikler: ['Havuz', 'Plaj Erişimi', 'Spor Salonu', 'Otopark', 'Güvenlik', 'Restoran'],
      aylikAidat: '900₺',
      dolulukOrani: 85
    },
  ];

  // Filtreleme
  const filteredData = siteData.filter(site => {
    const matchesSearch = site.ad.toLowerCase().includes(search.toLowerCase()) ||
                         site.adres.toLowerCase().includes(search.toLowerCase()) ||
                         site.sehir.toLowerCase().includes(search.toLowerCase());
    const matchesSehir = !sehirFilter || site.sehir === sehirFilter;
    const matchesDurum = !durumFilter || site.durum === durumFilter;
    return matchesSearch && matchesSehir && matchesDurum;
  });

  // Pagination
  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplam: siteData.length,
    aktif: siteData.filter(s => s.durum === 'Aktif').length,
    yapimda: siteData.filter(s => s.durum === 'Yapım Aşamasında').length,
    toplamBirim: siteData.reduce((acc, s) => acc + s.toplamBirim, 0),
    toplamSakin: siteData.reduce((acc, s) => acc + s.toplamSakin, 0),
  };

  const sehirler = [...new Set(siteData.map(s => s.sehir))];

  return (
    <div className="space-y-6">
      {/* Başlık ve İstatistikler */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Siteler</h1>
          <p className="text-gray-400 mt-1">Tüm siteleri yönetin ve takip edin</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Dışa Aktar
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Site
          </Button>
        </div>
      </div>

      {/* İstatistik Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Site</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.aktif}</div>
          <div className="text-sm text-gray-400">Aktif Site</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.yapimda}</div>
          <div className="text-sm text-gray-400">Yapım Aşamasında</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-2xl font-bold text-purple-400">{stats.toplamBirim}</div>
          <div className="text-sm text-gray-400">Toplam Birim</div>
        </Card>
        <Card className="bg-gradient-to-br from-indigo-600/20 to-violet-600/20 border-indigo-500/30">
          <div className="text-2xl font-bold text-indigo-400">{stats.toplamSakin}</div>
          <div className="text-sm text-gray-400">Toplam Sakin</div>
        </Card>
      </div>

      {/* Filtreler */}
      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Site adı, adres veya şehir ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              placeholder="Şehir"
              value={sehirFilter}
              onChange={(e) => setSehirFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Şehirler' },
                ...sehirler.map(s => ({ value: s, label: s }))
              ]}
              className="w-40"
            />
            <Select
              placeholder="Durum"
              value={durumFilter}
              onChange={(e) => setDurumFilter(e.target.value)}
              options={[
                { value: '', label: 'Tümü' },
                { value: 'Aktif', label: 'Aktif' },
                { value: 'Yapım Aşamasında', label: 'Yapım Aşamasında' },
                { value: 'Pasif', label: 'Pasif' },
              ]}
              className="w-40"
            />
            <div className="flex bg-gray-800 rounded-lg p-1">
              <Button
                variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Grid View */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedData.map(site => (
              <Card key={site.id} className="hover:border-indigo-500/50 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white text-xl">
                      <Building className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{site.ad}</h3>
                      <p className="text-sm text-gray-500">{site.sehir}, {site.ilce}</p>
                    </div>
                  </div>
                  <Badge 
                    variant={site.durum === 'Aktif' ? 'success' : site.durum === 'Yapım Aşamasında' ? 'warning' : 'secondary'}
                    className={site.durum === 'Aktif' ? 'bg-green-500/20 text-green-400' : site.durum === 'Yapım Aşamasında' ? 'bg-amber-500/20 text-amber-400' : ''}
                  >
                    {site.durum}
                  </Badge>
                </div>

                <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  {site.adres}
                </div>

                <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-gray-800">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-white">{site.toplamBirim}</div>
                    <div className="text-xs text-gray-500">Birim</div>
                  </div>
                  <div className="text-center border-x border-gray-800">
                    <div className="text-lg font-semibold text-white">{site.toplamSakin}</div>
                    <div className="text-xs text-gray-500">Sakin</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-white">{site.dolulukOrani}%</div>
                    <div className="text-xs text-gray-500">Doluluk</div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="text-sm text-gray-500">
                    Aylık Aidat: <span className="text-white font-medium">{site.aylikAidat}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => { setSelectedSite(site); setIsModalOpen(true); }}>
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <Table
            columns={[
              { key: 'ad', title: 'Site' },
              { key: 'lokasyon', title: 'Lokasyon' },
              { key: 'birim', title: 'Birim/Sakin' },
              { key: 'aidat', title: 'Aidat' },
              { key: 'durum', title: 'Durum' },
              { key: 'islemler', title: 'İşlemler', align: 'right' as const },
            ]}
            data={paginatedData.map(site => ({
              ad: (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium text-white">{site.ad}</div>
                    <div className="text-sm text-gray-500">Yön: {site.yonetici}</div>
                  </div>
                </div>
              ),
              lokasyon: (
                <div className="text-gray-400">
                  <div>{site.sehir}, {site.ilce}</div>
                  <div className="text-sm">{site.adres}</div>
                </div>
              ),
              birim: (
                <div className="text-white">
                  <div>{site.toplamBirim} Birim</div>
                  <div className="text-sm text-gray-500">{site.toplamSakin} Sakin</div>
                </div>
              ),
              aidat: <span className="text-white font-medium">{site.aylikAidat}</span>,
              durum: (
                <Badge 
                  variant={site.durum === 'Aktif' ? 'success' : site.durum === 'Yapım Aşamasında' ? 'warning' : 'secondary'}
                >
                  {site.durum}
                </Badge>
              ),
              islemler: (
                <div className="flex items-center justify-end gap-2">
                  <Button variant="ghost" size="sm" onClick={() => { setSelectedSite(site); setIsModalOpen(true); }}>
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
            }))}
          />
        )}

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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Site Detayları" size="lg">
        {selectedSite && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white">
                <Building className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white">{selectedSite.ad}</h3>
                <div className="flex items-center gap-2 text-gray-400 mt-1">
                  <MapPin className="w-4 h-4" />
                  {selectedSite.adres}, {selectedSite.ilce}, {selectedSite.sehir}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">{selectedSite.toplamBirim}</div>
                <div className="text-sm text-gray-500">Toplam Birim</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">{selectedSite.toplamSakin}</div>
                <div className="text-sm text-gray-500">Toplam Sakin</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">{selectedSite.etapSayisi}</div>
                <div className="text-sm text-gray-500">Etap Sayısı</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">{selectedSite.blokSayisi}</div>
                <div className="text-sm text-gray-500">Blok Sayısı</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-white mb-3">İletişim Bilgileri</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Yönetici:</span>
                    <span className="text-white">{selectedSite.yonetici}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Telefon:</span>
                    <span className="text-white">{selectedSite.telefon}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">E-posta:</span>
                    <span className="text-white">{selectedSite.email}</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-white mb-3">Site Özellikleri</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedSite.ozellikler.map((oz: string) => (
                    <Badge key={oz} variant="primary" className="bg-indigo-500/20 text-indigo-400">
                      {oz}
                    </Badge>
                  ))}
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
