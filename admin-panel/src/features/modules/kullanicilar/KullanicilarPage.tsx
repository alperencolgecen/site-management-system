import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, MoreHorizontal, UserCheck, UserX } from 'lucide-react';

export default function KullanicilarPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [rolFilter, setRolFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi kullanıcı verileri
  const kullaniciData = [
    { id: 1, ad: 'Ahmet', soyad: 'Yılmaz', eposta: 'ahmet.yilmaz@email.com', telefon: '0532 123 4567', rol: 'Admin', durum: 'Aktif', sonGiris: '15.01.2024 09:30', kayitTarihi: '01.01.2023' },
    { id: 2, ad: 'Ayşe', soyad: 'Demir', eposta: 'ayse.demir@email.com', telefon: '0533 987 6543', rol: 'Yönetim Kurulu', durum: 'Aktif', sonGiris: '14.01.2024 16:45', kayitTarihi: '15.02.2023' },
    { id: 3, ad: 'Mehmet', soyad: 'Kaya', eposta: 'mehmet.kaya@email.com', telefon: '0534 456 7890', rol: 'Muhasebe', durum: 'Pasif', sonGiris: '10.01.2024 11:20', kayitTarihi: '20.03.2023' },
    { id: 4, ad: 'Fatma', soyad: 'Şahin', eposta: 'fatma.sahin@email.com', telefon: '0535 789 0123', rol: 'Sakin', durum: 'Aktif', sonGiris: '15.01.2024 08:15', kayitTarihi: '05.04.2023' },
    { id: 5, ad: 'Ali', soyad: 'Öztürk', eposta: 'ali.ozturk@email.com', telefon: '0536 234 5678', rol: 'Teknik', durum: 'Aktif', sonGiris: '13.01.2024 14:30', kayitTarihi: '12.05.2023' },
    { id: 6, ad: 'Zeynep', soyad: 'Çelik', eposta: 'zeynep.celik@email.com', telefon: '0537 345 6789', rol: 'Güvenlik', durum: 'Aktif', sonGiris: '15.01.2024 07:00', kayitTarihi: '18.06.2023' },
    { id: 7, ad: 'Hasan', soyad: 'Aydın', eposta: 'hasan.aydin@email.com', telefon: '0538 456 7890', rol: 'Sakin', durum: 'Pasif', sonGiris: '05.01.2024 10:45', kayitTarihi: '22.07.2023' },
    { id: 8, ad: 'Elif', soyad: 'Koç', eposta: 'elif.koc@email.com', telefon: '0539 567 8901', rol: 'Sakin', durum: 'Aktif', sonGiris: '14.01.2024 19:20', kayitTarihi: '30.08.2023' },
  ];

  // Filtreleme
  const filteredData = kullaniciData.filter(user => {
    const matchesSearch = user.ad.toLowerCase().includes(search.toLowerCase()) ||
                         user.soyad.toLowerCase().includes(search.toLowerCase()) ||
                         user.eposta.toLowerCase().includes(search.toLowerCase()) ||
                         user.telefon.includes(search);
    const matchesDurum = !durumFilter || user.durum === durumFilter;
    const matchesRol = !rolFilter || user.rol === rolFilter;
    return matchesSearch && matchesDurum && matchesRol;
  });

  // Pagination
  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'adSoyad', title: 'Ad Soyad' },
    { key: 'eposta', title: 'E-posta' },
    { key: 'telefon', title: 'Telefon' },
    { key: 'rol', title: 'Rol' },
    { key: 'durum', title: 'Durum' },
    { key: 'sonGiris', title: 'Son Giriş' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(user => ({
    ...user,
    adSoyad: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
          {user.ad[0]}{user.soyad[0]}
        </div>
        <div>
          <div className="font-medium text-white">{user.ad} {user.soyad}</div>
          <div className="text-sm text-gray-500">Kayıt: {user.kayitTarihi}</div>
        </div>
      </div>
    ),
    durum: (
      <Badge 
        variant={user.durum === 'Aktif' ? 'success' : 'secondary'}
        className={user.durum === 'Aktif' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-gray-500/20 text-gray-400'}
      >
        {user.durum === 'Aktif' ? <UserCheck className="w-3 h-3 mr-1" /> : <UserX className="w-3 h-3 mr-1" />}
        {user.durum}
      </Badge>
    ),
    rol: (
      <Badge variant="primary" className="bg-indigo-500/20 text-indigo-400 border-indigo-500/30">
        {user.rol}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedUser(user); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  // İstatistikler
  const stats = {
    toplam: kullaniciData.length,
    aktif: kullaniciData.filter(u => u.durum === 'Aktif').length,
    pasif: kullaniciData.filter(u => u.durum === 'Pasif').length,
    admin: kullaniciData.filter(u => u.rol === 'Admin').length,
  };

  return (
    <div className="space-y-6">
      {/* Başlık ve İstatistikler */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Kullanıcılar</h1>
          <p className="text-gray-400 mt-1">Sistem kullanıcılarını yönetin</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Dışa Aktar
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Kullanıcı
          </Button>
        </div>
      </div>

      {/* İstatistik Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
          <div className="text-2xl font-bold text-white">{stats.toplam}</div>
          <div className="text-sm text-gray-400">Toplam Kullanıcı</div>
        </Card>
        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="text-2xl font-bold text-green-400">{stats.aktif}</div>
          <div className="text-sm text-gray-400">Aktif Kullanıcı</div>
        </Card>
        <Card className="bg-gradient-to-br from-gray-600/20 to-slate-600/20 border-gray-500/30">
          <div className="text-2xl font-bold text-gray-400">{stats.pasif}</div>
          <div className="text-sm text-gray-400">Pasif Kullanıcı</div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="text-2xl font-bold text-amber-400">{stats.admin}</div>
          <div className="text-sm text-gray-400">Admin Kullanıcı</div>
        </Card>
      </div>

      {/* Filtreler ve Tablo */}
      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Ad, soyad, e-posta veya telefon ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              placeholder="Durum"
              value={durumFilter}
              onChange={(e) => setDurumFilter(e.target.value)}
              options={[
                { value: '', label: 'Tümü' },
                { value: 'Aktif', label: 'Aktif' },
                { value: 'Pasif', label: 'Pasif' },
              ]}
              className="w-40"
            />
            <Select
              placeholder="Rol"
              value={rolFilter}
              onChange={(e) => setRolFilter(e.target.value)}
              options={[
                { value: '', label: 'Tümü' },
                { value: 'Admin', label: 'Admin' },
                { value: 'Yönetim Kurulu', label: 'Yönetim Kurulu' },
                { value: 'Muhasebe', label: 'Muhasebe' },
                { value: 'Teknik', label: 'Teknik' },
                { value: 'Güvenlik', label: 'Güvenlik' },
                { value: 'Sakin', label: 'Sakin' },
              ]}
              className="w-48"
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
            <Button
              variant="secondary"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
            >
              Önceki
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <Button
                key={page}
                variant={currentPage === page ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            ))}
            <Button
              variant="secondary"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
            >
              Sonraki
            </Button>
          </div>
        </div>
      </Card>

      {/* Detay Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Kullanıcı Detayları"
        size="lg"
      >
        {selectedUser && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-700">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-semibold">
                {selectedUser.ad[0]}{selectedUser.soyad[0]}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedUser.ad} {selectedUser.soyad}</h3>
                <p className="text-gray-400">{selectedUser.eposta}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500">Telefon</label>
                <p className="text-white">{selectedUser.telefon}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Rol</label>
                <p className="text-white">{selectedUser.rol}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Durum</label>
                <Badge variant={selectedUser.durum === 'Aktif' ? 'success' : 'secondary'}>
                  {selectedUser.durum}
                </Badge>
              </div>
              <div>
                <label className="text-sm text-gray-500">Son Giriş</label>
                <p className="text-white">{selectedUser.sonGiris}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Kayıt Tarihi</label>
                <p className="text-white">{selectedUser.kayitTarihi}</p>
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
