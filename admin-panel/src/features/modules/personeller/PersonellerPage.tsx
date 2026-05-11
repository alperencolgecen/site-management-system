import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Phone, Mail, MapPin, Briefcase, Calendar, DollarSign, User, Globe, Flag, Languages } from 'lucide-react';

export default function PersonellerPage() {
  const [search, setSearch] = useState('');
  const [pozisyonFilter, setPozisyonFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPersonel, setSelectedPersonel] = useState<any>(null);

  // Coğrafya odaklı uluslararası personel verileri
  const personelData = [
    { id: 1, ad: 'Ahmet', soyad: 'Yılmaz', pozisyon: 'Güvenlik Amiri', departman: 'Güvenlik', telefon: '+90 532 123 4567', eposta: 'ahmet.yilmaz@site.com', maas: 8500, iseBaslama: '01.03.2020', durum: 'Aktif', site: 'Güneş Sitesi', vardiya: '08:00-20:00', ulke: 'Türkiye', milliyet: 'Türk', dil: 'Türkçe', dogumYeri: 'İstanbul', ehliyet: 'B Sınıfı', egitim: 'Lise' },
    { id: 2, ad: 'John', soyad: 'Miller', pozisyon: 'Teknik Direktör', departman: 'Teknik', telefon: '+1 555 987 6543', eposta: 'john.miller@site.com', maas: 25000, iseBaslama: '15.06.2019', durum: 'Aktif', site: 'Deniz Sitesi', vardiya: '09:00-18:00', ulke: 'Amerika Birleşik Devletleri', milliyet: 'Amerikan', dil: 'İngilizce', dogumYeri: 'California', ehliyet: 'A Sınıfı', egitim: 'Mühendislik' },
    { id: 3, ad: 'Maria', soyad: 'Garcia', pozisyon: 'Temizlik Şefi', departman: 'Temizlik', telefon: '+34 612 456 7890', eposta: 'maria.garcia@site.com', maas: 9000, iseBaslama: '01.01.2021', durum: 'Aktif', site: 'Orman Sitesi', vardiya: '06:00-14:00', ulke: 'İspanya', milliyet: 'İspanyol', dil: 'İspanyolca', dogumYeri: 'Madrid', ehliyet: 'B Sınıfı', egitim: 'Lise' },
    { id: 4, ad: 'Fatma', soyad: 'Şahin', pozisyon: 'Peyzaj Uzmanı', departman: 'Bakım', telefon: '+90 535 789 0123', eposta: 'fatma.sahin@site.com', maas: 7500, iseBaslama: '20.04.2020', durum: 'İzinli', site: 'Güneş Sitesi', vardiya: '07:00-15:00', ulke: 'Türkiye', milliyet: 'Türk', dil: 'Türkçe', dogumYeri: 'Ankara', ehliyet: 'B Sınıfı', egitim: 'Üniversite' },
    { id: 5, ad: 'Hans', soyad: 'Schmidt', pozisyon: 'Kapı Görevlisi', departman: 'Bakım', telefon: '+49 171 234 5678', eposta: 'hans.schmidt@site.com', maas: 7000, iseBaslama: '10.09.2022', durum: 'Aktif', site: 'Yıldız Residence', vardiya: 'Sabit', ulke: 'Almanya', milliyet: 'Alman', dil: 'Almanca', dogumYeri: 'Berlin', ehliyet: 'B Sınıfı', egitim: 'Lise' },
    { id: 6, ad: 'Li', soyad: 'Wang', pozisyon: 'Mutfak Şefi', departman: 'Yemek', telefon: '+86 138 345 6789', eposta: 'li.wang@site.com', maas: 12000, iseBaslama: '01.07.2021', durum: 'Aktif', site: 'Ege Park', vardiya: '06:00-14:00', ulke: 'Çin', milliyet: 'Çinli', dil: 'Çince', dogumYeri: 'Beijing', ehliyet: 'Yok', egitim: 'Lise' },
    { id: 7, ad: 'Anna', soyad: 'Jansen', pozisyon: 'Muhasebeci', departman: 'İdari', telefon: '+31 6 123 45678', eposta: 'anna.jansen@site.com', maas: 15000, iseBaslama: '05.05.2022', durum: 'Aktif', site: 'Deniz Sitesi', vardiya: '08:00-17:00', ulke: 'Hollanda', milliyet: 'Hollandalı', dil: 'Felemenkçe', dogumYeri: 'Amsterdam', ehliyet: 'B Sınıfı', egitim: 'Üniversite' },
    { id: 8, ad: 'Pierre', soyad: 'Dubois', pozisyon: 'Elektrik Teknisyeni', departman: 'Teknik', telefon: '+33 6 234 56789', eposta: 'pierre.dubois@site.com', maas: 11000, iseBaslama: '15.08.2021', durum: 'Aktif', site: 'Güneş Sitesi', vardiya: '08:00-16:00', ulke: 'Fransa', milliyet: 'Fransız', dil: 'Fransızca', dogumYeri: 'Paris', ehliyet: 'B Sınıfı', egitim: 'Teknik Lise' },
  ];

  const filteredData = personelData.filter(p => {
    const matchesSearch = p.ad.toLowerCase().includes(search.toLowerCase()) || p.soyad.toLowerCase().includes(search.toLowerCase());
    const matchesPozisyon = !pozisyonFilter || p.pozisyon === pozisyonFilter;
    const matchesDurum = !durumFilter || p.durum === durumFilter;
    return matchesSearch && matchesPozisyon && matchesDurum;
  });

  const stats = {
    toplam: personelData.length,
    aktif: personelData.filter(p => p.durum === 'Aktif').length,
    izinli: personelData.filter(p => p.durum === 'İzinli').length,
    toplamMaas: personelData.reduce((acc, p) => acc + p.maas, 0),
  };

  const pozisyonlar = [...new Set(personelData.map(p => p.pozisyon))];

  const getPozisyonColor = (poz: string) => {
    const colors: {[key: string]: string} = {
      'Güvenlik': 'bg-red-500/20 text-red-400',
      'Tekniker': 'bg-blue-500/20 text-blue-400',
      'Temizlik Görevlisi': 'bg-green-500/20 text-green-400',
      'Bahçıvan': 'bg-emerald-500/20 text-emerald-400',
      'Kapıcı': 'bg-amber-500/20 text-amber-400',
    };
    return colors[poz] || 'bg-gray-500/20 text-gray-400';
  };

  const columns = [
    { key: 'personel', title: 'Personel' },
    { key: 'pozisyon', title: 'Pozisyon' },
    { key: 'iletisim', title: 'İletişim' },
    { key: 'maas', title: 'Maaş' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(p => ({
    personel: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
          {p.ad[0]}{p.soyad[0]}
        </div>
        <div>
          <div className="font-medium text-white">{p.ad} {p.soyad}</div>
          <div className="text-sm text-gray-500">{p.site} • {p.dogumYeri}</div>
          <div className="text-xs text-gray-400 flex items-center gap-1"><Globe className="w-3 h-3" /> {p.ulke}</div>
        </div>
      </div>
    ),
    pozisyon: (
      <div>
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPozisyonColor(p.pozisyon)}`}>
          {p.pozisyon}
        </span>
        <div className="text-sm text-gray-500 mt-1">{p.departman}</div>
        <div className="text-xs text-gray-400 flex items-center gap-1"><Languages className="w-3 h-3" /> {p.dil}</div>
      </div>
    ),
    iletisim: (
      <div className="text-sm">
        <div className="text-gray-400 flex items-center gap-1"><Phone className="w-3 h-3" /> {p.telefon}</div>
        <div className="text-gray-500 flex items-center gap-1"><Mail className="w-3 h-3" /> {p.eposta}</div>
      </div>
    ),
    maas: <span className="font-semibold text-white">{p.maas.toLocaleString('tr-TR')} ₺</span>,
    durum: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        p.durum === 'Aktif' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
      }`}>
        {p.durum}
      </span>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedPersonel(p); setIsModalOpen(true); }}>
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
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Personel Yönetimi</h1>
          <p className="text-gray-400 mt-1">Site personelini yönetin</p>
        </div>
        <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Yeni Personel</Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-3xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Personel</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-3xl font-bold text-green-400">{stats.aktif}</div>
          <div className="text-sm text-gray-400">Aktif Çalışan</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-3xl font-bold text-amber-400">{stats.izinli}</div>
          <div className="text-sm text-gray-400">İzinli</div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30">
          <div className="text-3xl font-bold text-purple-400">{stats.toplamMaas.toLocaleString('tr-TR')} ₺</div>
          <div className="text-sm text-gray-400">Toplam Maaş Bütçesi</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Personel ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={pozisyonFilter} onChange={(e) => setPozisyonFilter(e.target.value)} options={[{ value: '', label: 'Tüm Pozisyonlar' }, ...pozisyonlar.map(p => ({ value: p, label: p }))]} className="w-44" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, { value: 'Aktif', label: 'Aktif' }, { value: 'İzinli', label: 'İzinli' }]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Personel Detayı" size="md">
        {selectedPersonel && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-semibold">
                {selectedPersonel.ad[0]}{selectedPersonel.soyad[0]}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedPersonel.ad} {selectedPersonel.soyad}</h3>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${getPozisyonColor(selectedPersonel.pozisyon)}`}>
                  {selectedPersonel.pozisyon}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500 flex items-center gap-1"><Phone className="w-3 h-3" /> Telefon</div><div className="font-medium text-white">{selectedPersonel.telefon}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500 flex items-center gap-1"><Mail className="w-3 h-3" /> E-posta</div><div className="font-medium text-white">{selectedPersonel.eposta}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500 flex items-center gap-1"><MapPin className="w-3 h-3" /> Site</div><div className="font-medium text-white">{selectedPersonel.site}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500 flex items-center gap-1"><Briefcase className="w-3 h-3" /> Departman</div><div className="font-medium text-white">{selectedPersonel.departman}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500 flex items-center gap-1"><Calendar className="w-3 h-3" /> İşe Başlama</div><div className="font-medium text-white">{selectedPersonel.iseBaslama}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500 flex items-center gap-1"><DollarSign className="w-3 h-3" /> Maaş</div><div className="font-medium text-white">{selectedPersonel.maas.toLocaleString('tr-TR')} ₺</div></div>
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
