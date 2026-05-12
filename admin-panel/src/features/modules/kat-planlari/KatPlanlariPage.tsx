import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, LayoutGrid, ClipboardCheck, FileWarning, DoorOpen, Building, Home, FileText, Calendar, CheckCircle, Clock, AlertTriangle, Users, MapPin, Layers, Upload } from 'lucide-react';

export default function KatPlanlariPage() {
  const [search, setSearch] = useState('');
  const [blokFilter, setBlokFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [tipFilter, setTipFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi kat planı verileri
  const katPlanData = [
    { id: 1, blok: 'A Blok', kat: 'Zemin', daireSayisi: 4, tip: 'Konut', alanTipi: 'Standart', durum: 'Onaylı', revizyon: '2024-11', mimar: 'Mimar A', dosya: 'A-Zemin.pdf', boyut: '2.4 MB', yukleyen: 'Admin', onayTarihi: '2024-11-15', aciklama: 'Zemin kat dükkan planları' },
    { id: 2, blok: 'A Blok', kat: '1', daireSayisi: 4, tip: 'Konut', alanTipi: 'Standart', durum: 'Onaylı', revizyon: '2024-11', mimar: 'Mimar A', dosya: 'A-1Kat.pdf', boyut: '2.1 MB', yukleyen: 'Admin', onayTarihi: '2024-11-15', aciklama: '1. kat konut planları' },
    { id: 3, blok: 'B Blok', kat: 'Bodrum', daireSayisi: 2, tip: 'Ticari', alanTipi: 'Depo', durum: 'Taslak', revizyon: '2025-01', mimar: 'Mimar B', dosya: 'B-Bodrum.pdf', boyut: '1.8 MB', yukleyen: 'Yönetici', onayTarihi: '-', aciklama: 'Bodrum depo alanları' },
    { id: 4, blok: 'C Blok', kat: '2', daireSayisi: 6, tip: 'Konut', alanTipi: 'Dubleks', durum: 'Onaylı', revizyon: '2025-02', mimar: 'Mimar C', dosya: 'C-2Kat.pdf', boyut: '3.2 MB', yukleyen: 'Admin', onayTarihi: '2025-02-20', aciklama: '2. kat dubleks daireler' },
    { id: 5, blok: 'D Blok', kat: '3', daireSayisi: 5, tip: 'Konut', alanTipi: 'Çatı Dubleks', durum: 'İnceleme', revizyon: '2025-03', mimar: 'Mimar D', dosya: 'D-3Kat.pdf', boyut: '2.9 MB', yukleyen: 'Yönetici', onayTarihi: '-', aciklama: 'Çatı dubleks planları' },
    { id: 6, blok: 'E Blok', kat: 'Teras', daireSayisi: 0, tip: 'Ortak Alan', alanTipi: 'Teras', durum: 'Onaylı', revizyon: '2024-12', mimar: 'Mimar E', dosya: 'E-Teras.pdf', boyut: '1.5 MB', yukleyen: 'Admin', onayTarihi: '2024-12-10', aciklama: 'Ortak teras alanları' },
    { id: 7, blok: 'A Blok', kat: 'Çatı', daireSayisi: 1, tip: 'Teknik', alanTipi: 'Mekanik', durum: 'Onaylı', revizyon: '2024-10', mimar: 'Mimar A', dosya: 'A-Cati.pdf', boyut: '1.2 MB', yukleyen: 'Admin', onayTarihi: '2024-10-25', aciklama: 'Çatı mekanik planları' },
    { id: 8, blok: 'B Blok', kat: '1', daireSayisi: 8, tip: 'Konut', alanTipi: 'Stüdyo', durum: 'Taslak', revizyon: '2025-04', mimar: 'Mimar B', dosya: 'B-1Kat-Studyo.pdf', boyut: '2.6 MB', yukleyen: 'Yönetici', onayTarihi: '-', aciklama: '1. kat stüdyo daireler' },
  ];

  // Filtreleme
  const filteredData = katPlanData.filter(plan => {
    const matchesSearch = plan.blok.toLowerCase().includes(search.toLowerCase()) ||
                         plan.kat.toLowerCase().includes(search.toLowerCase()) ||
                         plan.mimar.toLowerCase().includes(search.toLowerCase());
    const matchesBlok = !blokFilter || plan.blok === blokFilter;
    const matchesDurum = !durumFilter || plan.durum === durumFilter;
    const matchesTip = !tipFilter || plan.tip === tipFilter;
    return matchesSearch && matchesBlok && matchesDurum && matchesTip;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamPlan: katPlanData.length,
    onayli: katPlanData.filter(p => p.durum === 'Onaylı').length,
    taslak: katPlanData.filter(p => p.durum === 'Taslak').length,
    incelemede: katPlanData.filter(p => p.durum === 'İnceleme').length,
    toplamDaire: katPlanData.reduce((a, p) => a + p.daireSayisi, 0),
    konut: katPlanData.filter(p => p.tip === 'Konut').length,
    ticari: katPlanData.filter(p => p.tip === 'Ticari').length,
    ortakAlan: katPlanData.filter(p => p.tip === 'Ortak Alan').length,
  };

  const bloklar = [...new Set(katPlanData.map(p => p.blok))];
  const durumlar = [...new Set(katPlanData.map(p => p.durum))];
  const tipler = [...new Set(katPlanData.map(p => p.tip))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'blok', title: 'Blok' },
    { key: 'kat', title: 'Kat' },
    { key: 'tip', title: 'Kullanım' },
    { key: 'alanTipi', title: 'Alan' },
    { key: 'daireSayisi', title: 'Ünite' },
    { key: 'mimar', title: 'Mimar' },
    { key: 'revizyon', title: 'Revizyon' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(plan => ({
    ...plan,
    blok: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
          <Building className="w-4 h-4 text-purple-400" />
        </div>
        <span className="font-medium text-white">{plan.blok}</span>
      </div>
    ),
    kat: (
      <div className="flex items-center gap-2">
        <Layers className="w-4 h-4 text-amber-400" />
        <span className="text-white">{plan.kat}</span>
      </div>
    ),
    tip: (
      <div className="flex items-center gap-2">
        {plan.tip === 'Konut' && <Home className="w-4 h-4 text-blue-400" />}
        {plan.tip === 'Ticari' && <Users className="w-4 h-4 text-green-400" />}
        {plan.tip === 'Ortak Alan' && <MapPin className="w-4 h-4 text-purple-400" />}
        {plan.tip === 'Teknik' && <AlertTriangle className="w-4 h-4 text-orange-400" />}
        <span className="text-white">{plan.tip}</span>
      </div>
    ),
    alanTipi: (
      <Badge className="bg-gray-500/20 text-gray-300 border-gray-500/30">
        {plan.alanTipi}
      </Badge>
    ),
    daireSayisi: (
      <div className="flex items-center gap-2">
        <DoorOpen className="w-4 h-4 text-cyan-400" />
        <span className="font-medium text-white">{plan.daireSayisi}</span>
      </div>
    ),
    mimar: (
      <div className="text-sm">
        <div className="font-medium text-white">{plan.mimar}</div>
        <div className="text-xs text-gray-500">{plan.yukleyen}</div>
      </div>
    ),
    revizyon: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <span className="text-white">{plan.revizyon}</span>
      </div>
    ),
    durum: (
      <Badge 
        variant={plan.durum === 'Onaylı' ? 'success' : plan.durum === 'Taslak' ? 'info' : 'warning'}
        className={
          plan.durum === 'Onaylı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          plan.durum === 'Taslak' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {plan.durum === 'Onaylı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         plan.durum === 'Taslak' ? <FileText className="w-3 h-3 mr-1" /> :
         <Clock className="w-3 h-3 mr-1" />}
        {plan.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedPlan(plan); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <Download className="w-4 h-4" />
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
            <LayoutGrid className="w-6 h-6 text-purple-400" />
            Kat Planları
          </h1>
          <p className="text-gray-400 mt-1">Bina kat planları ve mimari doküman yönetimi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Toplu İndir
          </Button>
          <Button variant="primary" leftIcon={<Upload className="w-4 h-4" />}>
            Plan Yükle
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-600/20 to-violet-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <LayoutGrid className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">{stats.toplamPlan}</div>
              <div className="text-sm text-gray-400">Toplam Plan</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm katlar</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <ClipboardCheck className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.onayli}</div>
              <div className="text-sm text-gray-400">Onaylı</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Kullanıma hazır</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.taslak}</div>
              <div className="text-sm text-gray-400">Taslak</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İnceleme bekliyor</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <DoorOpen className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.toplamDaire}</div>
              <div className="text-sm text-gray-400">Toplam Ünite</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm daireler</div>
        </Card>
      </div>

      {/* Blok Dağılımı ve Plan Durumu */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Blok Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {bloklar.map(blok => {
              const blokPlanlari = katPlanData.filter(p => p.blok === blok);
              const blokDaire = blokPlanlari.reduce((a, p) => a + p.daireSayisi, 0);
              return (
                <div key={blok} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <Building className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm">{blok}</div>
                      <div className="text-xs text-gray-500">{blokPlanlari.length} plan • {blokDaire} ünite</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">
                      {blokPlanlari.filter(p => p.durum === 'Onaylı').length}/{blokPlanlari.length} onaylı
                    </div>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full" 
                        style={{ width: `${(blokPlanlari.filter(p => p.durum === 'Onaylı').length / blokPlanlari.length) * 100}%` }} 
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Plan Türü Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Home className="w-4 h-4" />Konut</span>
                <span className="text-blue-400">{stats.konut} plan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.konut / stats.toplamPlan) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Users className="w-4 h-4" />Ticari</span>
                <span className="text-green-400">{stats.ticari} plan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.ticari / stats.toplamPlan) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><MapPin className="w-4 h-4" />Ortak Alan</span>
                <span className="text-purple-400">{stats.ortakAlan} plan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full" style={{ width: `${(stats.ortakAlan / stats.toplamPlan) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><AlertTriangle className="w-4 h-4" />Teknik</span>
                <span className="text-orange-400">{katPlanData.filter(p => p.tip === 'Teknik').length} plan</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" style={{ width: `${(katPlanData.filter(p => p.tip === 'Teknik').length / stats.toplamPlan) * 100}%` }} />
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
              placeholder="Blok, kat veya mimar ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Blok"
              value={blokFilter}
              onChange={(e) => setBlokFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Bloklar' },
                ...bloklar.map(b => ({ value: b, label: b }))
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
              label="Kullanım"
              value={tipFilter}
              onChange={(e) => setTipFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Tipler' },
                ...tipler.map(t => ({ value: t, label: t }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Kat Planı Detayı" size="md">
        {selectedPlan && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedPlan.blok} - {selectedPlan.kat}</h3>
                <p className="text-gray-400">{selectedPlan.tip} • {selectedPlan.alanTipi}</p>
              </div>
              <Badge 
                variant={selectedPlan.durum === 'Onaylı' ? 'success' : selectedPlan.durum === 'Taslak' ? 'info' : 'warning'}
                className="px-3 py-1"
              >
                {selectedPlan.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Mimar</div>
                <div className="font-medium text-white mt-1">{selectedPlan.mimar}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Yükleyen</div>
                <div className="font-medium text-white mt-1">{selectedPlan.yukleyen}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Daire Sayısı</div>
                <div className="font-medium text-white mt-1">{selectedPlan.daireSayisi} ünite</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Revizyon</div>
                <div className="font-medium text-white mt-1">{selectedPlan.revizyon}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Dosya</div>
                <div className="font-medium text-white mt-1">{selectedPlan.dosya}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Boyut</div>
                <div className="font-medium text-white mt-1">{selectedPlan.boyut}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedPlan.aciklama}</div>
            </div>

            {selectedPlan.onayTarihi !== '-' && (
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500 mb-2">Onay Tarihi</div>
                <div className="text-white">{selectedPlan.onayTarihi}</div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>İndir</Button>
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
