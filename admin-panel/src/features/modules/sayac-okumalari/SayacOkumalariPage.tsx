import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, BookMarked, ClipboardCheck, HelpCircle, TrendingUp, Activity, CheckCircle, XCircle, AlertTriangle, FileText, BarChart3, Target, Send, PlayCircle, PauseCircle, Clock, Zap, Database, Settings, User, Calendar } from 'lucide-react';

export default function SayacOkumalariPage() {
  const [search, setSearch] = useState('');
  const [dogrulamaFilter, setDogrulamaFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOkuma, setSelectedOkuma] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const okumaData = [
    { id: 1, sayacKodu: 'EM-A101', okuma: 18432, tarih: '2025-05-01', okuyan: 'SayacApp', onceki: 18210, tuketim: 222, dogrulama: 'Onaylı', birim: 'Elektrik', birimFiyati: '0.45 TL/kWh', maliyet: 99.90, okumaTuru: 'Otomatik', notlar: 'Normal okuma' },
    { id: 2, sayacKodu: 'SU-B205', okuma: 942, tarih: '2025-05-01', okuyan: 'SayacApp', onceki: 921, tuketim: 21, dogrulama: 'Onaylı', birim: 'Su', birimFiyati: '8.50 TL/m³', maliyet: 178.50, okumaTuru: 'Otomatik', notlar: 'Normal okuma' },
    { id: 3, sayacKodu: 'EM-C312', okuma: 22109, tarih: '2025-05-01', okuyan: 'Manuel', onceki: 22109, tuketim: 0, dogrulama: 'İnceleme', birim: 'Elektrik', birimFiyati: '0.45 TL/kWh', maliyet: 0, okumaTuru: 'Manuel', notlar: 'Sıfır tüketim kontrol edilecek' },
    { id: 4, sayacKodu: 'DOG-C09', okuma: 120884, tarih: '2025-05-01', okuyan: 'SayacApp', onceki: 120799, tuketim: 85, dogrulama: 'Onaylı', birim: 'Doğalgaz', birimFiyati: '4.25 TL/m³', maliyet: 361.25, okumaTuru: 'Otomatik', notlar: 'Normal okuma' },
    { id: 5, sayacKodu: 'EM-DEP1', okuma: 40211, tarih: '2025-05-01', okuyan: 'SayacApp', onceki: 40211, tuketim: 0, dogrulama: 'İnceleme', birim: 'Elektrik', birimFiyati: '0.45 TL/kWh', maliyet: 0, okumaTuru: 'Otomatik', notlar: 'Pasif sayaç' },
    { id: 6, sayacKodu: 'SU-A301', okuma: 756, tarih: '2025-05-01', okuyan: 'Manuel', onceki: 748, tuketim: 8, dogrulama: 'Onaylı', birim: 'Su', birimFiyati: '8.50 TL/m³', maliyet: 68.00, okumaTuru: 'Manuel', notlar: 'Manuel okuma' },
    { id: 7, sayacKodu: 'EM-HAVUZ', okuma: 8934, tarih: '2025-05-01', okuyan: 'SayacApp', onceki: 8484, tuketim: 450, dogrulama: 'Onaylı', birim: 'Elektrik', birimFiyati: '0.45 TL/kWh', maliyet: 202.50, okumaTuru: 'Otomatik', notlar: 'Havuz pompası' },
    { id: 8, sayacKodu: 'DOG-GEN1', okuma: 45234, tarih: '2025-05-01', okuyan: 'SayacApp', onceki: 45114, tuketim: 120, dogrulama: 'Onaylı', birim: 'Doğalgaz', birimFiyati: '4.25 TL/m³', maliyet: 510.00, okumaTuru: 'Otomatik', notlar: 'Jeneratör yakıtı' },
  ];

  const filteredData = okumaData.filter(okuma => {
    const matchesSearch = okuma.sayacKodu.toLowerCase().includes(search.toLowerCase()) ||
                         okuma.okuyan.toLowerCase().includes(search.toLowerCase());
    const matchesDogrulama = !dogrulamaFilter || okuma.dogrulama === dogrulamaFilter;
    return matchesSearch && matchesDogrulama;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    toplamKayit: okumaData.length,
    onayli: okumaData.filter(o => o.dogrulama === 'Onaylı').length,
    incelemede: okumaData.filter(o => o.dogrulama === 'İnceleme').length,
    toplamTuketim: okumaData.reduce((acc, o) => acc + o.tuketim, 0),
    toplamMaliyet: okumaData.reduce((acc, o) => acc + o.maliyet, 0),
    otomatik: okumaData.filter(o => o.okumaTuru === 'Otomatik').length,
    manuel: okumaData.filter(o => o.okumaTuru === 'Manuel').length,
    elektrik: okumaData.filter(o => o.birim === 'Elektrik').length,
    su: okumaData.filter(o => o.birim === 'Su').length,
    dogalgaz: okumaData.filter(o => o.birim === 'Doğalgaz').length,
  };

  const dogrulamalar = [...new Set(okumaData.map(o => o.dogrulama))];
  const birimler = [...new Set(okumaData.map(o => o.birim))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'sayacKodu', title: 'Sayaç' },
    { key: 'okuma', title: 'Endeks' },
    { key: 'onceki', title: 'Önceki' },
    { key: 'tuketim', title: 'Tüketim' },
    { key: 'maliyet', title: 'Maliyet' },
    { key: 'okuyan', title: 'Kaynak' },
    { key: 'dogrulama', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(okuma => ({
    ...okuma,
    tarih: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <span className="text-white">{okuma.tarih}</span>
      </div>
    ),
    sayacKodu: (
      <div className="max-w-xs">
        <div className="font-medium text-white">{okuma.sayacKodu}</div>
        <div className="text-xs text-gray-500 mt-1">{okuma.birim}</div>
      </div>
    ),
    okuma: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-gray-400" />
          <span className="text-white font-medium">{okuma.okuma.toLocaleString()}</span>
        </div>
        <div className="text-xs text-gray-500 mt-1">{okuma.okumaTuru}</div>
      </div>
    ),
    onceki: (
      <div className="max-w-xs">
        <div className="text-gray-400">{okuma.onceki.toLocaleString()}</div>
      </div>
    ),
    tuketim: (
      <div className="max-w-xs">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-gray-400" />
          <span className={`font-medium ${
            okuma.tuketim === 0 ? 'text-red-400' :
            okuma.tuketim > 100 ? 'text-orange-400' :
            'text-emerald-400'
          }`}>
            {okuma.tuketim}
          </span>
        </div>
        <div className="text-xs text-gray-500 mt-1">{okuma.birimFiyati}</div>
      </div>
    ),
    maliyet: (
      <div className="max-w-xs">
        <div className="text-blue-400 font-medium">₺{okuma.maliyet.toFixed(2)}</div>
      </div>
    ),
    okuyan: (
      <div className="flex items-center gap-2">
        <User className="w-4 h-4 text-gray-400" />
        <span className="text-white">{okuma.okuyan}</span>
      </div>
    ),
    dogrulama: (
      <Badge 
        variant={okuma.dogrulama === 'Onaylı' ? 'success' : 'warning'}
        className={
          okuma.dogrulama === 'Onaylı' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {okuma.dogrulama === 'Onaylı' ? <CheckCircle className="w-3 h-3 mr-1" /> :
         <HelpCircle className="w-3 h-3 mr-1" />}
        {okuma.dogrulama}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedOkuma(okuma); setIsModalOpen(true); }}>
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400">
          <BarChart3 className="w-4 h-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <BookMarked className="w-6 h-6 text-yellow-400" />
            Sayaç Okumaları
          </h1>
          <p className="text-gray-400 mt-1">Tüketim farkı vurgulu; sıfır tüketim incelemeye düşüyor.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Okuma Gir
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-yellow-600/20 to-amber-600/20 border-yellow-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
              <BookMarked className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">{stats.toplamKayit}</div>
              <div className="text-sm text-gray-400">Toplam Kayıt</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm okumalar</div>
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
          <div className="text-xs text-gray-500">Doğrulanmış</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.toplamTuketim}</div>
              <div className="text-sm text-gray-400">Toplam Tüketim</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Birim bazında</div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">₺{stats.toplamMaliyet.toFixed(0)}</div>
              <div className="text-sm text-gray-400">Toplam Maliyet</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tahmini maliyet</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Okuma Durumları" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Onaylı</div>
              <div className="text-2xl font-bold text-green-400">{stats.onayli}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">İncelemede</div>
              <div className="text-xl font-bold text-amber-400">{stats.incelemede}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Otomatik</div>
              <div className="text-xl font-bold text-blue-400">{stats.otomatik}</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Manuel</div>
              <div className="text-xl font-bold text-purple-400">{stats.manuel}</div>
            </div>
          </div>
        </Card>

        <Card title="Birim Tipi Dağılımı" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Zap className="w-4 h-4" />Elektrik</span>
                <span className="text-yellow-400">{stats.elektrik} sayaç</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full" style={{ width: `${(stats.elektrik / stats.toplamKayit) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Database className="w-4 h-4" />Su</span>
                <span className="text-blue-400">{stats.su} sayaç</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.su / stats.toplamKayit) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Activity className="w-4 h-4" />Doğalgaz</span>
                <span className="text-green-400">{stats.dogalgaz} sayaç</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.dogalgaz / stats.toplamKayit) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Sayaç kodu ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Doğrulama"
              value={dogrulamaFilter}
              onChange={(e) => setDogrulamaFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Durumlar' },
                ...dogrulamalar.map(d => ({ value: d, label: d }))
              ]}
              className="w-40"
            />
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>
              Filtrele
            </Button>
          </div>
        </div>

        <Table columns={columns} data={tableData} />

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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Okuma Detayı" size="md">
        {selectedOkuma && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedOkuma.sayacKodu}</h3>
                <p className="text-gray-400">{selectedOkuma.birim}</p>
              </div>
              <Badge 
                variant={selectedOkuma.dogrulama === 'Onaylı' ? 'success' : 'warning'}
                className="px-3 py-1"
              >
                {selectedOkuma.dogrulama}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Okuma Tarihi</div>
                <div className="font-medium text-white mt-1">{selectedOkuma.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Okuma Türü</div>
                <div className="font-medium text-white mt-1">{selectedOkuma.okumaTuru}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Mevcut Okuma</div>
                <div className="font-medium text-white mt-1">{selectedOkuma.okuma.toLocaleString()}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Önceki Okuma</div>
                <div className="font-medium text-white mt-1">{selectedOkuma.onceki.toLocaleString()}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tüketim</div>
                <div className="font-medium text-white mt-1">{selectedOkuma.tuketim}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Birim Fiyatı</div>
                <div className="font-medium text-white mt-1">{selectedOkuma.birimFiyati}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Maliyet</div>
                <div className="font-medium text-white mt-1">₺{selectedOkuma.maliyet.toFixed(2)}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Okuyan</div>
                <div className="font-medium text-white mt-1">{selectedOkuma.okuyan}</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Notlar</div>
              <div className="text-white">{selectedOkuma.notlar}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor İndir</Button>
              <Button variant="secondary" leftIcon={<BarChart3 className="w-4 h-4" />}>Tüketim Grafiği</Button>
              <Button variant="primary" leftIcon={<CheckCircle className="w-4 h-4" />}>Onayla</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
