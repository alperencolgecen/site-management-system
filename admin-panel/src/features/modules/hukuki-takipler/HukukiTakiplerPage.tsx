import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, Gavel, Calendar, User, Building, FileText, AlertCircle, CheckCircle, Clock, Scale, Shield, TrendingUp, MapPin, Phone, Mail, Briefcase } from 'lucide-react';

export default function HukukiTakiplerPage() {
  const [search, setSearch] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [avukatFilter, setAvukatFilter] = useState('');
  const [asamaFilter, setAsamaFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTakip, setSelectedTakip] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi hukuki takip verileri
  const hukukiTakipData = [
    { id: 1, konu: 'Aidat icra', borclu: 'Kooperatif üyesi', tutar: 42000, asama: 'Ödeme emri', avukat: 'Mehmet Hukuk', durum: 'Devam', acilis: '2025-01-15', sonDurusma: '2025-05-20', telefon: '0212 555 0101', email: 'mehmet@mehmethukuk.com', aciklama: '3 ay aidat borcu tahsili için icra takibi' },
    { id: 2, konu: 'Ortak alan tahliyesi', borclu: 'Ticari ünite B-12', tutar: 0, asama: 'Dava açıldı', avukat: 'Ayşe & Ortakları', durum: 'Devam', acilis: '2025-02-01', sonDurusma: '2025-06-15', telefon: '0312 444 9090', email: 'info@aysehukuk.com', aciklama: 'Ortak alanın usulsüz kullanımı nedeniyle tahliye davası' },
    { id: 3, konu: 'Hasar tazminatı', borclu: 'Komşu birim C-44', tutar: 18500, asama: 'Uzlaşma', avukat: 'Legal Partners', durum: 'Kapandı', acilis: '2025-03-10', sonDurusma: '2025-04-20', telefon: '0216 222 7788', email: 'contact@legalpartners.com', aciklama: 'Su sızıntısından kaynaklanan hasar tazminatı' },
    { id: 4, konu: 'Kapıcı alacağı', borclu: 'Yönetim şirketi', tutar: 72000, asama: 'İhtar', avukat: 'Mehmet Hukuk', durum: 'Bekliyor', acilis: '2025-04-05', sonDurusma: '2025-07-10', telefon: '0212 555 0101', email: 'mehmet@mehmethukuk.com', aciklama: 'Ödenmeyen kapıcı maaşları için alacak takibi' },
    { id: 5, konu: 'Maddi tazminat', borclu: 'Asansör firması', tutar: 35000, asama: 'Dava açıldı', avukat: 'Kara Hukuk', durum: 'Devam', acilis: '2025-01-20', sonDurusma: '2025-05-25', telefon: '0224 111 3344', email: 'info@karahukuk.com', aciklama: 'Asansör arızası nedeniyle maddi tazminat davası' },
    { id: 6, konu: 'Kira alacağı', borclu: 'Dükkan kiracısı', tutar: 25000, asama: 'Ödeme emri', avukat: 'Yıldız Hukuk Danışmanlık', durum: 'Devam', acilis: '2025-02-15', sonDurusma: '2025-06-30', telefon: '0242 555 9988', email: 'yildiz@yildizhukuk.com', aciklama: 'Ödenmeyen kira borcu tahsili' },
  ];

  // Filtreleme
  const filteredData = hukukiTakipData.filter(takip => {
    const matchesSearch = takip.konu.toLowerCase().includes(search.toLowerCase()) ||
                         takip.borclu.toLowerCase().includes(search.toLowerCase()) ||
                         takip.avukat.toLowerCase().includes(search.toLowerCase());
    const matchesDurum = !durumFilter || takip.durum === durumFilter;
    const matchesAvukat = !avukatFilter || takip.avukat === avukatFilter;
    const matchesAsama = !asamaFilter || takip.asama === asamaFilter;
    return matchesSearch && matchesDurum && matchesAvukat && matchesAsama;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamTakip: hukukiTakipData.length,
    devam: hukukiTakipData.filter(t => t.durum === 'Devam').length,
    kapandi: hukukiTakipData.filter(t => t.durum === 'Kapandı').length,
    bekliyor: hukukiTakipData.filter(t => t.durum === 'Bekliyor').length,
    toplamTutar: hukukiTakipData.reduce((acc, t) => acc + t.tutar, 0),
    odemeEmri: hukukiTakipData.filter(t => t.asama === 'Ödeme emri').length,
    dava: hukukiTakipData.filter(t => t.asama === 'Dava açıldı').length,
    uzlasma: hukukiTakipData.filter(t => t.asama === 'Uzlaşma').length,
    ihtar: hukukiTakipData.filter(t => t.asama === 'İhtar').length,
  };

  const durumlar = [...new Set(hukukiTakipData.map(t => t.durum))];
  const avukatlar = [...new Set(hukukiTakipData.map(t => t.avukat))];
  const asamalar = [...new Set(hukukiTakipData.map(t => t.asama))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'konu', title: 'Konu' },
    { key: 'borclu', title: 'Taraf' },
    { key: 'tutar', title: 'Tutar' },
    { key: 'asama', title: 'Aşama' },
    { key: 'avukat', title: 'Büro' },
    { key: 'sonDurusma', title: 'Son Duruşma' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(takip => ({
    ...takip,
    konu: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
          <Gavel className="w-4 h-4 text-amber-400" />
        </div>
        <span className="font-medium text-white">{takip.konu}</span>
      </div>
    ),
    borclu: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center">
          <User className="w-4 h-4 text-rose-400" />
        </div>
        <span className="text-sm text-gray-400 max-w-[200px] line-clamp-2">{takip.borclu}</span>
      </div>
    ),
    tutar: (
      <div className="flex items-center gap-2">
        <TrendingUp className="w-4 h-4 text-emerald-400" />
        <span className="font-semibold text-emerald-400/95 tabular-nums">{takip.tutar.toLocaleString('tr-TR')} ₺</span>
      </div>
    ),
    asama: (
      <div className="flex items-center gap-2">
        <Scale className="w-4 h-4 text-blue-400" />
        <span className="text-white">{takip.asama}</span>
      </div>
    ),
    avukat: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-slate-500/20 flex items-center justify-center">
          <Briefcase className="w-4 h-4 text-slate-400" />
        </div>
        <div>
          <div className="font-medium text-white">{takip.avukat}</div>
          <div className="text-xs text-gray-500">{takip.telefon}</div>
        </div>
      </div>
    ),
    sonDurusma: (
      <div className={`text-sm flex items-center gap-2 ${
        new Date(takip.sonDurusma) < new Date() ? 'text-red-400' : 'text-amber-400'
      }`}>
        <Calendar className="w-4 h-4" />
        {takip.sonDurusma}
      </div>
    ),
    durum: (
      <Badge 
        variant={
          takip.durum === 'Devam' ? 'warning' :
          takip.durum === 'Kapandı' ? 'success' :
          'info'
        }
        className={
          takip.durum === 'Devam' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
          takip.durum === 'Kapandı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
      >
        {takip.durum === 'Devam' ? <Clock className="w-3 h-3 mr-1" /> :
         takip.durum === 'Kapandı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         <AlertCircle className="w-3 h-3 mr-1" />}
        {takip.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedTakip(takip); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <FileText className="w-4 h-4" />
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
            <Gavel className="w-6 h-6 text-amber-400" />
            Hukuki Takipler
          </h1>
          <p className="text-gray-400 mt-1">Dava takipleri ve hukuki süreç yönetimi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Dosya
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Gavel className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.toplamTakip}</div>
              <div className="text-sm text-gray-400">Toplam Dosya</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm takipler</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.devam}</div>
              <div className="text-sm text-gray-400">Devam Eden</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İşlem sürecinde</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.kapandi}</div>
              <div className="text-sm text-gray-400">Kapandı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tamamlananlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-600/20 to-green-600/20 border-emerald-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-400">{(stats.toplamTutar / 1000).toFixed(0)}K ₺</div>
              <div className="text-sm text-gray-400">Toplam Tutar</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tutar toplamı</div>
        </Card>
      </div>

      {/* Durum Dağılımı ve Aşama İstatistikleri */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Durum Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Clock className="w-4 h-4" />Devam Eden</span>
                <span className="text-amber-400">{stats.devam} dosya</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" style={{ width: `${(stats.devam / stats.toplamTakip) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><CheckCircle className="w-4 h-4" />Kapandı</span>
                <span className="text-green-400">{stats.kapandi} dosya</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.kapandi / stats.toplamTakip) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><AlertCircle className="w-4 h-4" />Bekliyor</span>
                <span className="text-blue-400">{stats.bekliyor} dosya</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" style={{ width: `${(stats.bekliyor / stats.toplamTakip) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Aşama Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Scale className="w-4 h-4" />Ödeme Emri</span>
                <span className="text-blue-400">{stats.odemeEmri} dosya</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.odemeEmri / stats.toplamTakip) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Building className="w-4 h-4" />Dava Açıldı</span>
                <span className="text-purple-400">{stats.dava} dosya</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full" style={{ width: `${(stats.dava / stats.toplamTakip) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Shield className="w-4 h-4" />Uzlaşma</span>
                <span className="text-amber-400">{stats.uzlasma} dosya</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: `${(stats.uzlasma / stats.toplamTakip) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><AlertCircle className="w-4 h-4" />İhtar</span>
                <span className="text-red-400">{stats.ihtar} dosya</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-500 to-rose-500 rounded-full" style={{ width: `${(stats.ihtar / stats.toplamTakip) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Tablo ve Filtreler */}
      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Konu, taraf veya avukat ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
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
              label="Avukat"
              value={avukatFilter}
              onChange={(e) => setAvukatFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Avukatlar' },
                ...avukatlar.map(a => ({ value: a, label: a }))
              ]}
              className="w-40"
            />
            <Select
              label="Aşama"
              value={asamaFilter}
              onChange={(e) => setAsamaFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Aşamalar' },
                ...asamalar.map(a => ({ value: a, label: a }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Hukuki Takip Detayı" size="md">
        {selectedTakip && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedTakip.konu}</h3>
                <p className="text-gray-400">{selectedTakip.borclu}</p>
              </div>
              <Badge 
                variant={
                  selectedTakip.durum === 'Devam' ? 'warning' :
                  selectedTakip.durum === 'Kapandı' ? 'success' :
                  'info'
                }
                className="px-3 py-1"
              >
                {selectedTakip.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Aşama</div>
                <div className="font-medium text-white mt-1">{selectedTakip.asama}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tutar</div>
                <div className="font-medium text-white mt-1">{selectedTakip.tutar.toLocaleString('tr-TR')} ₺</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Açılış Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedTakip.acilis}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Son Duruşma</div>
                <div className="font-medium text-white mt-1">{selectedTakip.sonDurusma}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Avukat Bilgileri</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span className="text-white">{selectedTakip.avukat}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span className="text-white">{selectedTakip.telefon}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-green-400" />
                  <span className="text-white">{selectedTakip.email}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedTakip.aciklama}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Doküman</Button>
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
