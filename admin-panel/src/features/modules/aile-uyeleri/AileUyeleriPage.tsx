import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Phone, Mail, Users, Home, Calendar, User, CheckCircle, AlertCircle, UserPlus, UserMinus, Heart } from 'lucide-react';

export default function AileUyeleriPage() {
  const [search, setSearch] = useState('');
  const [yakinlikFilter, setYakinlikFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUye, setSelectedUye] = useState<any>(null);

  const uyeData = [
    { id: 1, ad: 'Zeynep', soyad: 'Veli', sakin: 'Ali Veli', birim: 'A-101', site: 'Güneş Sitesi', yakinlik: 'Eş', durum: 'Aktif', telefon: '0532 123 4567', email: 'zeynep.veli@email.com', tc: '12345678901', dogumTarihi: '15.05.1985', aciklama: 'Site yönetimi ile iletişimde' },
    { id: 2, ad: 'Can', soyad: 'Yılmaz', sakin: 'Fatma Yılmaz', birim: 'B-202', site: 'Güneş Sitesi', yakinlik: 'Çocuk', durum: 'Aktif', telefon: '0545 234 5678', email: 'can.yilmaz@email.com', tc: '23456789012', dogumTarihi: '20.03.2010', aciklama: 'Öğrenci' },
    { id: 3, ad: 'Elif', soyad: 'Demir', sakin: 'Hasan Demir', birim: 'C-305', site: 'Orman Sitesi', yakinlik: 'Eş', durum: 'Aktif', telefon: '0538 345 6789', email: 'elif.demir@email.com', tc: '34567890123', dogumTarihi: '10.09.1988', aciklama: 'Ev hanımı' },
    { id: 4, ad: 'Mehmet', soyad: 'Kaya', sakin: 'Ayşe Kaya', birim: 'D-501', site: 'Yıldız Residence', yakinlik: 'Çocuk', durum: 'Aktif', telefon: '0555 456 7890', email: 'mehmet.kaya@email.com', tc: '45678901234', dogumTarihi: '25.07.2008', aciklama: 'Lise öğrencisi' },
    { id: 5, ad: 'Fatma', soyad: 'Çelik', sakin: 'Zeynep Çelik', birim: 'E-102', site: 'Ege Park', yakinlik: 'Anne', durum: 'Aktif', telefon: '0533 567 8901', email: 'fatma.celik@email.com', tc: '56789012345', dogumTarihi: '12.02.1965', aciklama: 'Emekli öğretmen' },
    { id: 6, ad: 'Ahmet', soyad: 'Özkan', sakin: 'Mehmet Özkan', birim: 'F-203', site: 'Deniz Sitesi', yakinlik: 'Baba', durum: 'Pasif', telefon: '0542 678 9012', email: 'ahmet.ozkan@email.com', tc: '67890123456', dogumTarihi: '08.11.1960', aciklama: 'Taşındı' },
    { id: 7, ad: 'Ayşe', soyad: 'Demir', sakin: 'Hasan Demir', birim: 'C-305', site: 'Orman Sitesi', yakinlik: 'Çocuk', durum: 'Aktif', telefon: '0539 789 0123', email: 'ayse.demir@email.com', tc: '78901234567', dogumTarihi: '30.06.2015', aciklama: 'İlkokul öğrencisi' },
    { id: 8, ad: 'Mustafa', soyad: 'Veli', sakin: 'Ali Veli', birim: 'A-101', site: 'Güneş Sitesi', yakinlik: 'Baba', durum: 'Aktif', telefon: '0537 890 1234', email: 'mustafa.veli@email.com', tc: '89012345678', dogumTarihi: '22.08.1982', aciklama: 'Mühendis' },
  ];

  const filteredData = uyeData.filter(u => {
    const matchesSearch = u.ad.toLowerCase().includes(search.toLowerCase()) ||
                         u.soyad.toLowerCase().includes(search.toLowerCase()) ||
                         u.sakin.toLowerCase().includes(search.toLowerCase());
    const matchesYakinlik = !yakinlikFilter || u.yakinlik === yakinlikFilter;
    const matchesDurum = !durumFilter || u.durum === durumFilter;
    return matchesSearch && matchesYakinlik && matchesDurum;
  });

  const stats = {
    toplam: uyeData.length,
    aktif: uyeData.filter(u => u.durum === 'Aktif').length,
    pasif: uyeData.filter(u => u.durum === 'Pasif').length,
    es: uyeData.filter(u => u.yakinlik === 'Eş').length,
    cocuk: uyeData.filter(u => u.yakinlik === 'Çocuk').length,
    ebeveyn: uyeData.filter(u => u.yakinlik === 'Anne' || u.yakinlik === 'Baba').length,
  };

  const yakinliklar = [...new Set(uyeData.map(u => u.yakinlik))];

  const getYakinlikColor = (y: string) => {
    switch (y) {
      case 'Eş': return 'bg-pink-500/20 text-pink-400 border-pink-500/30';
      case 'Çocuk': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Anne':
      case 'Baba': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getYakinlikIcon = (y: string) => {
    switch (y) {
      case 'Eş': return <Heart className="w-3 h-3" />;
      case 'Çocuk': return <User className="w-3 h-3" />;
      case 'Anne':
      case 'Baba': return <Users className="w-3 h-3" />;
      default: return <UserPlus className="w-3 h-3" />;
    }
  };

  const columns = [
    { key: 'uye', title: 'Üye' },
    { key: 'bilgi', title: 'Bilgi' },
    { key: 'iletisim', title: 'İletişim' },
    { key: 'yakinlik', title: 'Yakınlık' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = filteredData.map(u => ({
    uye: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
          {u.ad.charAt(0)}{u.soyad.charAt(0)}
        </div>
        <div>
          <div className="font-medium text-white">{u.ad} {u.soyad}</div>
          <div className="text-sm text-gray-500">{u.tc}</div>
        </div>
      </div>
    ),
    bilgi: (
      <div>
        <div className="text-white">{u.sakin} • {u.birim}</div>
        <div className="text-sm text-gray-500">{u.site}</div>
        <div className="text-xs text-gray-400">Doğum: {u.dogumTarihi}</div>
      </div>
    ),
    iletisim: (
      <div className="text-sm">
        <div className="text-gray-400 flex items-center gap-1"><Phone className="w-3 h-3" /> {u.telefon}</div>
        <div className="text-gray-500 flex items-center gap-1"><Mail className="w-3 h-3" /> {u.email}</div>
      </div>
    ),
    yakinlik: (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getYakinlikColor(u.yakinlik)}`}>
        {getYakinlikIcon(u.yakinlik)}
        <span className="ml-1">{u.yakinlik}</span>
      </span>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedUye(u); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className={u.durum === 'Aktif' ? 'text-red-400' : 'text-green-400'}>
          {u.durum === 'Aktif' ? <UserMinus className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Aile Üyeleri</h1>
          <p className="text-gray-400 mt-1">Sakinlerin aile üyelerini ve iletişim bilgilerini yönetin</p>
        </div>
        <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>Yeni Üye</Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Üye</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.aktif}</div>
          <div className="text-sm text-gray-400">Aktif</div>
        </Card>
        <Card className="bg-gradient-to-br from-gray-600/20 to-slate-600/20 border-gray-500/30">
          <div className="text-2xl font-bold text-gray-400">{stats.pasif}</div>
          <div className="text-sm text-gray-400">Pasif</div>
        </Card>
        <Card className="bg-gradient-to-br from-pink-600/20 to-rose-600/20 border-pink-500/30">
          <div className="text-2xl font-bold text-pink-400">{stats.es}</div>
          <div className="text-sm text-gray-400">Eş</div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="text-2xl font-bold text-blue-400">{stats.cocuk}</div>
          <div className="text-sm text-gray-400">Çocuk</div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input placeholder="Üye adı veya sakin ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-3">
            <Select value={yakinlikFilter} onChange={(e) => setYakinlikFilter(e.target.value)} options={[{ value: '', label: 'Tüm Yakınlıklar' }, ...yakinliklar.map(y => ({ value: y, label: y }))]} className="w-40" />
            <Select value={durumFilter} onChange={(e) => setDurumFilter(e.target.value)} options={[{ value: '', label: 'Tümü' }, { value: 'Aktif', label: 'Aktif' }, { value: 'Pasif', label: 'Pasif' }]} className="w-32" />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>Filtrele</Button>
          </div>
        </div>
        <Table columns={columns} data={tableData} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Üye Detayı" size="md">
        {selectedUye && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                {selectedUye.ad.charAt(0)}{selectedUye.soyad.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedUye.ad} {selectedUye.soyad}</h3>
                <p className="text-gray-400">{selectedUye.sakin} • {selectedUye.yakinlik}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">TC Kimlik</div><div className="font-medium text-white">{selectedUye.tc}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Doğum Tarihi</div><div className="font-medium text-white">{selectedUye.dogumTarihi}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Telefon</div><div className="font-medium text-white">{selectedUye.telefon}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Email</div><div className="font-medium text-white">{selectedUye.email}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Birim</div><div className="font-medium text-white">{selectedUye.birim}</div></div>
              <div className="bg-gray-800/50 rounded-lg p-3"><div className="text-sm text-gray-500">Site</div><div className="font-medium text-white">{selectedUye.site}</div></div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-1">Açıklama</div>
              <div className="text-white">{selectedUye.aciklama}</div>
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
