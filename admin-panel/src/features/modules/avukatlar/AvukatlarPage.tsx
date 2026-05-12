import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Gavel, Building2, Briefcase, FolderOpen, User, Phone, Mail, Calendar, CheckCircle, XCircle, AlertCircle, Star, MapPin, Shield, Scale, FileText } from 'lucide-react';

export default function AvukatlarPage() {
  const [search, setSearch] = useState('');
  const [baroFilter, setBaroFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [uzmanlikFilter, setUzmanlikFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAvukat, setSelectedAvukat] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi avukat verileri
  const avukatData = [
    { id: 1, ad: 'Mehmet Hukuk', baro: 'İstanbul', uzmanlik: 'İcra / Tahsilat', telefon: '0212 555 0101', email: 'mehmet@mehmethukuk.com', aktifDosya: 12, durum: 'Aktif', kurulus: '2015', adres: 'Büyükçekmece, İstanbul', web: 'www.mehmethukuk.com', aciklama: 'Özellikle icra ve tahsilat davalarında uzmanlaşmış büro' },
    { id: 2, ad: 'Ayşe & Ortakları', baro: 'Ankara', uzmanlik: 'Kira uyuşmazlığı', telefon: '0312 444 9090', email: 'info@aysehukuk.com', aktifDosya: 5, durum: 'Aktif', kurulus: '2018', adres: 'Çankaya, Ankara', web: 'www.aysehukuk.com', aciklama: 'Kira hukuku ve gayrimenkul uyuşmazlıkları' },
    { id: 3, ad: 'Demir Hukuk Bürosu', baro: 'İzmir', uzmanlik: 'Tüketici', telefon: '0232 333 1212', email: 'demir@demirhukuk.com', aktifDosya: 0, durum: 'Pasif', kurulus: '2020', adres: 'Karşıyaka, İzmir', web: 'www.demirhukuk.com', aciklama: 'Tüketici hakları ve ürün sorumluluğu davaları' },
    { id: 4, ad: 'Legal Partners', baro: 'İstanbul', uzmanlik: 'Şirketler hukuku', telefon: '0216 222 7788', email: 'contact@legalpartners.com', aktifDosya: 3, durum: 'Aktif', kurulus: '2012', adres: 'Kadıköy, İstanbul', web: 'www.legalpartners.com', aciklama: 'Şirket hukuku ve ticari hukuk alanında hizmet' },
    { id: 5, ad: 'Kara Hukuk', baro: 'Bursa', uzmanlik: 'Aile hukuku', telefon: '0224 111 3344', email: 'info@karahukuk.com', aktifDosya: 8, durum: 'Aktif', kurulus: '2016', adres: 'Osmangazi, Bursa', web: 'www.karahukuk.com', aciklama: 'Boşanma, velayet ve nafaka davaları' },
    { id: 6, ad: 'Yıldız Hukuk Danışmanlık', baro: 'Antalya', uzmanlik: 'İnşaat hukuku', telefon: '0242 555 9988', email: 'yildiz@yildizhukuk.com', aktifDosya: 15, durum: 'Aktif', kurulus: '2014', adres: 'Muratpaşa, Antalya', web: 'www.yildizhukuk.com', aciklama: 'İnşaat sözleşmeleri ve mimarlık uyuşmazlıkları' },
  ];

  // Filtreleme
  const filteredData = avukatData.filter(avukat => {
    const matchesSearch = avukat.ad.toLowerCase().includes(search.toLowerCase()) ||
                         avukat.uzmanlik.toLowerCase().includes(search.toLowerCase()) ||
                         avukat.adres.toLowerCase().includes(search.toLowerCase());
    const matchesBaro = !baroFilter || avukat.baro === baroFilter;
    const matchesDurum = !durumFilter || avukat.durum === durumFilter;
    const matchesUzmanlik = !uzmanlikFilter || avukat.uzmanlik === uzmanlikFilter;
    return matchesSearch && matchesBaro && matchesDurum && matchesUzmanlik;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamAvukat: avukatData.length,
    aktif: avukatData.filter(a => a.durum === 'Aktif').length,
    pasif: avukatData.filter(a => a.durum === 'Pasif').length,
    toplamDosya: avukatData.reduce((acc, avukat) => acc + avukat.aktifDosya, 0),
    istanbul: avukatData.filter(a => a.baro === 'İstanbul').length,
    ankara: avukatData.filter(a => a.baro === 'Ankara').length,
    izmir: avukatData.filter(a => a.baro === 'İzmir').length,
    diger: avukatData.filter(a => !['İstanbul', 'Ankara', 'İzmir'].includes(a.baro)).length,
  };

  const barolar = [...new Set(avukatData.map(a => a.baro))];
  const durumlar = [...new Set(avukatData.map(a => a.durum))];
  const uzmanlikAlanlari = [...new Set(avukatData.map(a => a.uzmanlik))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'ad', title: 'Büro' },
    { key: 'baro', title: 'Baro' },
    { key: 'uzmanlik', title: 'Uzmanlık' },
    { key: 'telefon', title: 'İletişim' },
    { key: 'aktifDosya', title: 'Dosya' },
    { key: 'kurulus', title: 'Kuruluş' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(avukat => ({
    ...avukat,
    ad: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-slate-500/20 flex items-center justify-center">
          <Gavel className="w-4 h-4 text-slate-400" />
        </div>
        <div>
          <div className="font-medium text-white">{avukat.ad}</div>
          <div className="text-xs text-gray-500">{avukat.web}</div>
        </div>
      </div>
    ),
    baro: (
      <div className="flex items-center gap-2">
        <Building2 className="w-4 h-4 text-purple-400" />
        <span className="text-white">{avukat.baro}</span>
      </div>
    ),
    uzmanlik: (
      <div className="flex items-center gap-2">
        <Scale className="w-4 h-4 text-amber-400" />
        <span className="text-sm text-gray-400">{avukat.uzmanlik}</span>
      </div>
    ),
    telefon: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
          <Phone className="w-4 h-4 text-blue-400" />
        </div>
        <div>
          <div className="text-white text-sm">{avukat.telefon}</div>
          <div className="text-xs text-gray-500">{avukat.email}</div>
        </div>
      </div>
    ),
    aktifDosya: (
      <div className="flex items-center gap-2">
        <FolderOpen className="w-4 h-4 text-indigo-400" />
        <span className="tabular-nums text-indigo-300">{avukat.aktifDosya}</span>
      </div>
    ),
    kurulus: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <span className="text-white text-sm">{avukat.kurulus}</span>
      </div>
    ),
    durum: (
      <Badge 
        variant={avukat.durum === 'Aktif' ? 'success' : 'info'}
        className={
          avukat.durum === 'Aktif' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          'bg-gray-500/20 text-gray-400 border-gray-500/30'
        }
      >
        {avukat.durum === 'Aktif' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         <XCircle className="w-3 h-3 mr-1" />}
        {avukat.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedAvukat(avukat); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <Mail className="w-4 h-4" />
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
            <Gavel className="w-6 h-6 text-slate-400" />
            Avukatlar & Bürolar
          </h1>
          <p className="text-gray-400 mt-1">Hukuk iş ortakları ve büro yönetimi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Büro
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-slate-600/20 to-gray-600/20 border-slate-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-slate-500/20 flex items-center justify-center">
              <Gavel className="w-5 h-5 text-slate-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-400">{stats.toplamAvukat}</div>
              <div className="text-sm text-gray-400">Toplam Büro</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm kayıtlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.aktif}</div>
              <div className="text-sm text-gray-400">Aktif</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İşletimde</div>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
              <FolderOpen className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-indigo-400">{stats.toplamDosya}</div>
              <div className="text-sm text-gray-400">Açık Dosya</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm bürolarda</div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-600/20 to-violet-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">{barolar.length}</div>
              <div className="text-sm text-gray-400">Baro</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Farklı iller</div>
        </Card>
      </div>

      {/* Baro Dağılımı ve Uzmanlık Alanları */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Baro Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Building2 className="w-4 h-4" />İstanbul</span>
                <span className="text-purple-400">{stats.istanbul} büro</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full" style={{ width: `${(stats.istanbul / stats.toplamAvukat) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Building2 className="w-4 h-4" />Ankara</span>
                <span className="text-blue-400">{stats.ankara} büro</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.ankara / stats.toplamAvukat) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Building2 className="w-4 h-4" />İzmir</span>
                <span className="text-green-400">{stats.izmir} büro</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.izmir / stats.toplamAvukat) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Building2 className="w-4 h-4" />Diğer</span>
                <span className="text-amber-400">{stats.diger} büro</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: `${(stats.diger / stats.toplamAvukat) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Uzmanlık Alanları" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {uzmanlikAlanlari.map(uzmanlik => {
              const alanAvukatlari = avukatData.filter(a => a.uzmanlik === uzmanlik);
              const alanDosyalari = alanAvukatlari.reduce((acc, avukat) => acc + avukat.aktifDosya, 0);
              return (
                <div key={uzmanlik} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
                      <Scale className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm">{uzmanlik}</div>
                      <div className="text-xs text-gray-500">{alanAvukatlari.length} büro • {alanDosyalari} dosya</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">{alanDosyalari} dosya</div>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" 
                        style={{ width: `${(alanDosyalari / stats.toplamDosya) * 100}%` }} 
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
              placeholder="İsim, uzmanlık veya adres ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Baro"
              value={baroFilter}
              onChange={(e) => setBaroFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Barolar' },
                ...barolar.map(b => ({ value: b, label: b }))
              ]}
              className="w-40"
            />
            <Select
              label="Durum"
              value={durumFilter}
              onChange={(e) => setDurumFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Durumlar' },
                ...durumlar.map(d => ({ value: d, label: d }))
              ]}
              className="w-40"
            />
            <Select
              label="Uzmanlık"
              value={uzmanlikFilter}
              onChange={(e) => setUzmanlikFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Alanlar' },
                ...uzmanlikAlanlari.map(u => ({ value: u, label: u }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Avukat Bürosu Detayı" size="md">
        {selectedAvukat && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedAvukat.ad}</h3>
                <p className="text-gray-400">{selectedAvukat.baro} Barosu</p>
              </div>
              <Badge 
                variant={selectedAvukat.durum === 'Aktif' ? 'success' : 'info'}
                className="px-3 py-1"
              >
                {selectedAvukat.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Uzmanlık Alanı</div>
                <div className="font-medium text-white mt-1">{selectedAvukat.uzmanlik}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kuruluş Yılı</div>
                <div className="font-medium text-white mt-1">{selectedAvukat.kurulus}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Açık Dosya Sayısı</div>
                <div className="font-medium text-white mt-1">{selectedAvukat.aktifDosya} dosya</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Web Sitesi</div>
                <div className="font-medium text-white mt-1">{selectedAvukat.web}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">İletişim Bilgileri</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span className="text-white">{selectedAvukat.telefon}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-green-400" />
                  <span className="text-white">{selectedAvukat.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span className="text-white">{selectedAvukat.adres}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedAvukat.aciklama}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<Mail className="w-4 h-4" />}>E-posta</Button>
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
