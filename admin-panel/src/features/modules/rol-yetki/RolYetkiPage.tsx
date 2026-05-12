import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Shield, Users, Key, Lock, Unlock, Settings, UserCheck, UserX, Database, Activity, AlertTriangle, CheckCircle, XCircle, ShieldCheck, ShieldOff } from 'lucide-react';

export default function RolYetkiPage() {
  const [search, setSearch] = useState('');
  const [rolFilter, setRolFilter] = useState('');
  const [modulFilter, setModulFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedYetki, setSelectedYetki] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi rol yetki verileri
  const rolYetkiData = [
    { id: 1, rol: 'Site Yöneticisi', yetki: 'sakin.read', modul: 'Sakin Yönetimi', seviye: 'Tam', durum: 'Aktif', aciklama: 'Tüm sakin bilgilerini görüntüleme', kullaniciSayisi: 3, sonDegisiklik: '15.11.2024' },
    { id: 2, rol: 'Site Yöneticisi', yetki: 'odemeler.write', modul: 'Muhasebe', seviye: 'Tam', durum: 'Aktif', aciklama: 'Ödeme işlemlerini yönetme', kullaniciSayisi: 3, sonDegisiklik: '15.11.2024' },
    { id: 3, rol: 'Finans Sorumlusu', yetki: 'fatura.approve', modul: 'Muhasebe', seviye: 'Onay', durum: 'Aktif', aciklama: 'Fatura onay yetkisi', kullaniciSayisi: 2, sonDegisiklik: '10.11.2024' },
    { id: 4, rol: 'Güvenlik Amiri', yetki: 'ziyaretci.manage', modul: 'Güvenlik', seviye: 'Operasyon', durum: 'Aktif', aciklama: 'Ziyaretçi yönetimi', kullaniciSayisi: 5, sonDegisiklik: '08.11.2024' },
    { id: 5, rol: 'Sakin', yetki: 'duyuru.read', modul: 'İletişim', seviye: 'Okuma', durum: 'Aktif', aciklama: 'Duyuruları görüntüleme', kullaniciSayisi: 150, sonDegisiklik: '01.11.2024' },
    { id: 6, rol: 'Bakım Teknisyeni', yetki: 'bakim.create', modul: 'Bakım', seviye: 'Operasyon', durum: 'Aktif', aciklama: 'Bakım kaydı oluşturma', kullaniciSayisi: 8, sonDegisiklik: '12.11.2024' },
    { id: 7, rol: 'Yönetim Kurulu', yetki: 'rapor.view', modul: 'Raporlama', seviye: 'Okuma', durum: 'Aktif', aciklama: 'Raporları görüntüleme', kullaniciSayisi: 7, sonDegisiklik: '05.11.2024' },
    { id: 8, rol: 'Sistem Yöneticisi', yetki: 'system.admin', modul: 'Sistem', seviye: 'Tam', durum: 'Aktif', aciklama: 'Sistem yönetimi yetkisi', kullaniciSayisi: 1, sonDegisiklik: '20.11.2024' },
  ];

  // Filtreleme
  const filteredData = rolYetkiData.filter(yetki => {
    const matchesSearch = yetki.rol.toLowerCase().includes(search.toLowerCase()) ||
                         yetki.yetki.toLowerCase().includes(search.toLowerCase()) ||
                         yetki.modul.toLowerCase().includes(search.toLowerCase());
    const matchesRol = !rolFilter || yetki.rol === rolFilter;
    const matchesModul = !modulFilter || yetki.modul === modulFilter;
    const matchesDurum = !durumFilter || yetki.durum === durumFilter;
    return matchesSearch && matchesRol && matchesModul && matchesDurum;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamYetki: rolYetkiData.length,
    aktifYetki: rolYetkiData.filter(y => y.durum === 'Aktif').length,
    pasifYetki: rolYetkiData.filter(y => y.durum === 'Pasif').length,
    toplamRol: new Set(rolYetkiData.map(y => y.rol)).size,
    toplamModul: new Set(rolYetkiData.map(y => y.modul)).size,
    tamYetki: rolYetkiData.filter(y => y.seviye === 'Tam').length,
  };

  const roller = [...new Set(rolYetkiData.map(y => y.rol))];
  const moduller = [...new Set(rolYetkiData.map(y => y.modul))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'rol', title: 'Rol' },
    { key: 'yetki', title: 'Yetki Kodu' },
    { key: 'modul', title: 'Modül' },
    { key: 'seviye', title: 'Seviye' },
    { key: 'kullanici', title: 'Kullanıcı' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(yetki => ({
    ...yetki,
    rol: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
          <Users className="w-4 h-4 text-purple-400" />
        </div>
        <div>
          <div className="font-medium text-white">{yetki.rol}</div>
          <div className="text-xs text-gray-500">{yetki.kullaniciSayisi} kullanıcı</div>
        </div>
      </div>
    ),
    yetki: (
      <div className="flex items-center gap-2">
        <Key className="w-4 h-4 text-amber-400" />
        <code className="text-xs bg-gray-800 px-2 py-1 rounded text-amber-300">{yetki.yetki}</code>
      </div>
    ),
    modul: (
      <div className="flex items-center gap-2">
        <Database className="w-4 h-4 text-blue-400" />
        <span className="text-white">{yetki.modul}</span>
      </div>
    ),
    seviye: (
      <Badge 
        variant={yetki.seviye === 'Tam' ? 'success' : yetki.seviye === 'Onay' ? 'warning' : 'info'}
        className={
          yetki.seviye === 'Tam' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          yetki.seviye === 'Onay' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
      >
        {yetki.seviye === 'Tam' ? <ShieldCheck className="w-3 h-3 mr-1" /> :
         yetki.seviye === 'Onay' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         <Eye className="w-3 h-3 mr-1" />}
        {yetki.seviye}
      </Badge>
    ),
    kullanici: (
      <div className="text-center">
        <div className="font-medium text-white">{yetki.kullaniciSayisi}</div>
        <div className="text-xs text-gray-500">kullanıcı</div>
      </div>
    ),
    durum: (
      <Badge 
        variant={yetki.durum === 'Aktif' ? 'success' : 'error'}
        className={
          yetki.durum === 'Aktif' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          'bg-red-500/20 text-red-400 border-red-500/30'
        }
      >
        {yetki.durum === 'Aktif' ? <Unlock className="w-3 h-3 mr-1" /> : <Lock className="w-3 h-3 mr-1" />}
        {yetki.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedYetki(yetki); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className={yetki.durum === 'Aktif' ? 'text-red-400' : 'text-green-400'}>
          {yetki.durum === 'Aktif' ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      {/* Başlık */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Shield className="w-6 h-6 text-purple-400" />
            Rol ve Yetki Yönetimi
          </h1>
          <p className="text-gray-400 mt-1">Kullanıcı rolleri ve yetki tanımlamaları</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Settings className="w-4 h-4" />}>
            Yetki Şablonları
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Yetki
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-600/20 to-violet-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">{stats.toplamYetki}</div>
              <div className="text-sm text-gray-400">Toplam Yetki</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">{stats.toplamRol} rol, {stats.toplamModul} modül</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Unlock className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.aktifYetki}</div>
              <div className="text-sm text-gray-400">Aktif Yetki</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Yetkili kullanıcılar</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.tamYetki}</div>
              <div className="text-sm text-gray-400">Tam Yetkili</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Sınırsız erişim</div>
        </Card>

        <Card className="bg-gradient-to-br from-red-600/20 to-rose-600/20 border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
              <Lock className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">{stats.pasifYetki}</div>
              <div className="text-sm text-gray-400">Pasif Yetki</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Erişim engelli</div>
        </Card>
      </div>

      {/* Yetki Dağılımı */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Rol Bazında Yetki Dağılımı" className="h-64">
          <div className="space-y-3 overflow-auto max-h-48">
            {roller.map(rol => {
              const rolYetkiler = rolYetkiData.filter(y => y.rol === rol);
              return (
                <div key={rol} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <Users className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm">{rol}</div>
                      <div className="text-xs text-gray-500">{rolYetkiler.length} yetki</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">{rolYetkiler.reduce((acc, y) => acc + y.kullaniciSayisi, 0)} kullanıcı</div>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full" 
                        style={{ width: `${(rolYetkiler.length / stats.toplamYetki) * 100}%` }} 
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Modül Bazında Yetki Dağılımı" className="h-64">
          <div className="space-y-3 overflow-auto max-h-48">
            {moduller.map(modul => {
              const modulYetkiler = rolYetkiData.filter(y => y.modul === modul);
              return (
                <div key={modul} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Database className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm">{modul}</div>
                      <div className="text-xs text-gray-500">{modulYetkiler.length} yetki</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">{modulYetkiler.reduce((acc, y) => acc + y.kullaniciSayisi, 0)} kullanıcı</div>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" 
                        style={{ width: `${(modulYetkiler.length / stats.toplamYetki) * 100}%` }} 
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Tablo ve Filtreler */}
      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Rol, yetki veya modül ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Rol"
              value={rolFilter}
              onChange={(e) => setRolFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Roller' },
                ...roller.map(r => ({ value: r, label: r }))
              ]}
              className="w-40"
            />
            <Select
              label="Modül"
              value={modulFilter}
              onChange={(e) => setModulFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Modüller' },
                ...moduller.map(m => ({ value: m, label: m }))
              ]}
              className="w-40"
            />
            <Select
              label="Durum"
              value={durumFilter}
              onChange={(e) => setDurumFilter(e.target.value)}
              options={[
                { value: '', label: 'Tümü' },
                { value: 'Aktif', label: 'Aktif' },
                { value: 'Pasif', label: 'Pasif' },
              ]}
              className="w-40"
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Yetki Detayı" size="md">
        {selectedYetki && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedYetki.rol}</h3>
                <p className="text-gray-400">{selectedYetki.modul}</p>
              </div>
              <Badge 
                variant={selectedYetki.durum === 'Aktif' ? 'success' : 'error'}
                className="text-lg px-3 py-1"
              >
                {selectedYetki.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Yetki Kodu</div>
                <div className="font-medium text-white flex items-center gap-2 mt-1">
                  <Key className="w-4 h-4 text-amber-400" />
                  <code className="text-amber-300">{selectedYetki.yetki}</code>
                </div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Seviye</div>
                <div className="font-medium text-white mt-1">{selectedYetki.seviye}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kullanıcı Sayısı</div>
                <div className="font-medium text-white mt-1">{selectedYetki.kullaniciSayisi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Son Değişiklik</div>
                <div className="font-medium text-white mt-1">{selectedYetki.sonDegisiklik}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedYetki.aciklama}</div>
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
