import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Trash2, Eye, Filter, Download, MessagesSquare, Send, MailOpen, PencilLine, Clock, CheckCircle, AlertCircle, Users, Mail, Smartphone, Globe, TrendingUp, Calendar, User, FileText } from 'lucide-react';

export default function MesajlarPage() {
  const [search, setSearch] = useState('');
  const [kanalFilter, setKanalFilter] = useState('');
  const [durumFilter, setDurumFilter] = useState('');
  const [gonderenFilter, setGonderenFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMesaj, setSelectedMesaj] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Gerçekçi mesaj verileri
  const mesajData = [
    { id: 1, gonderen: 'Yönetim', alici: 'Tüm sakinler', konu: 'Mayıs aidat hatırlatması', tarih: '2025-05-01 10:00', kanal: 'E-posta', durum: 'Gönderildi', okunmaOrani: 94, icerik: 'Değerli sakinlerimiz, Mayıs ayı aidat ödemelerinizin son günü 15 Mayıs 2025\'tir. Ödemelerinizi zamanında yapmanız önemle rica edilir.', gonderimSayisi: 245, okumaSayisi: 230, aciklama: 'Aylık aidat ödeme hatırlatması' },
    { id: 2, gonderen: 'Güvenlik', alici: 'A Blok', konu: 'Su kesintisi duyurusu', tarih: '2025-05-03 14:20', kanal: 'SMS', durum: 'Gönderildi', okunmaOrani: 88, icerik: 'A Blok sakinleri, 4 Mayıs 10:00-14:00 arasında su kesintisi yaşanacaktır. Lütfen önlem alınız.', gonderimSayisi: 48, okumaSayisi: 42, aciklama: 'Bakım çalışması nedeniyle su kesintisi' },
    { id: 3, gonderen: 'Site Yöneticisi', alici: 'Ali Veli', konu: 'Özel bilgilendirme', tarih: '2025-05-06 09:15', kanal: 'Portal', durum: 'Okundu', okunmaOrani: 100, icerik: 'Ali Bey, dairesiyle ilgili teknik sorun çözülmüştür. Bilgilerinize sunulur.', gonderimSayisi: 1, okumaSayisi: 1, aciklama: 'Teknik sorun çözüm bildirimi' },
    { id: 4, gonderen: 'Finans', alici: 'Borçlu liste', konu: 'Ödeme planı', tarih: '2025-05-08 11:40', kanal: 'E-posta', durum: 'Taslak', okunmaOrani: 0, icerik: 'Borçlu sakinlerimize özel ödeme planı seçenekleri sunulmaktadır. Detaylar için...', gonderimSayisi: 0, okumaSayisi: 0, aciklama: 'Ödeme planı teklifi taslağı' },
    { id: 5, gonderen: 'Temizlik', alici: 'B Blok', konu: 'Genel temizlik duyurusu', tarih: '2025-05-10 16:30', kanal: 'SMS', durum: 'Gönderildi', okunmaOrani: 92, icerik: 'B Blok sakinleri, 12 Mayıs 09:00-12:00 arasında koridor ve merdiven temizliği yapılacaktır.', gonderimSayisi: 52, okumaSayisi: 48, aciklama: 'Planlı temizlik çalışması' },
    { id: 6, gonderen: 'Yönetim', alici: 'Yönetim Kurulu', konu: 'Toplantı daveti', tarih: '2025-05-12 13:45', kanal: 'E-posta', durum: 'Gönderildi', okunmaOrani: 100, icerik: 'Değerli yönetim kurulu üyeleri, 20 Mayıs 2025 19:00\'da yapılacak olağanüstü genel kurul toplantısına davetlisiniz.', gonderimSayisi: 7, okumaSayisi: 7, aciklama: 'Genel kurul toplantısı' },
  ];

  // Filtreleme
  const filteredData = mesajData.filter(mesaj => {
    const matchesSearch = mesaj.konu.toLowerCase().includes(search.toLowerCase()) ||
                         mesaj.alici.toLowerCase().includes(search.toLowerCase()) ||
                         mesaj.gonderen.toLowerCase().includes(search.toLowerCase());
    const matchesKanal = !kanalFilter || mesaj.kanal === kanalFilter;
    const matchesDurum = !durumFilter || mesaj.durum === durumFilter;
    const matchesGonderen = !gonderenFilter || mesaj.gonderen === gonderenFilter;
    return matchesSearch && matchesKanal && matchesDurum && matchesGonderen;
  });

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // İstatistikler
  const stats = {
    toplamMesaj: mesajData.length,
    gonderildi: mesajData.filter(m => m.durum === 'Gönderildi').length,
    okundu: mesajData.filter(m => m.durum === 'Okundu').length,
    taslak: mesajData.filter(m => m.durum === 'Taslak').length,
    toplamGonderim: mesajData.reduce((acc, m) => acc + m.gonderimSayisi, 0),
    toplamOkuma: mesajData.reduce((acc, m) => acc + m.okumaSayisi, 0),
    ortalamaOkunma: mesajData.length > 0 ? Math.round(mesajData.reduce((acc, m) => acc + m.okunmaOrani, 0) / mesajData.length) : 0,
    eposta: mesajData.filter(m => m.kanal === 'E-posta').length,
    sms: mesajData.filter(m => m.kanal === 'SMS').length,
    portal: mesajData.filter(m => m.kanal === 'Portal').length,
  };

  const kanallar = [...new Set(mesajData.map(m => m.kanal))];
  const durumlar = [...new Set(mesajData.map(m => m.durum))];
  const gonderenler = [...new Set(mesajData.map(m => m.gonderen))];

  const columns = [
    { key: 'id', title: 'ID', width: '60px' },
    { key: 'tarih', title: 'Zaman' },
    { key: 'gonderen', title: 'Kimden' },
    { key: 'alici', title: 'Kime' },
    { key: 'konu', title: 'Konu' },
    { key: 'kanal', title: 'Kanal' },
    { key: 'okunmaOrani', title: 'Okunma' },
    { key: 'durum', title: 'Durum' },
    { key: 'islemler', title: 'İşlemler', align: 'right' as const },
  ];

  const tableData = paginatedData.map(mesaj => ({
    ...mesaj,
    tarih: (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        <span className="text-white">{mesaj.tarih}</span>
      </div>
    ),
    gonderen: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
          <User className="w-4 h-4 text-indigo-400" />
        </div>
        <span className="font-medium text-white">{mesaj.gonderen}</span>
      </div>
    ),
    alici: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
          <Users className="w-4 h-4 text-blue-400" />
        </div>
        <span className="text-white">{mesaj.alici}</span>
      </div>
    ),
    konu: (
      <div className="max-w-xs">
        <div className="font-medium text-white line-clamp-2">{mesaj.konu}</div>
        <div className="text-xs text-gray-500 mt-1">{mesaj.aciklama}</div>
      </div>
    ),
    kanal: (
      <div className="flex items-center gap-2">
        {mesaj.kanal === 'E-posta' && <Mail className="w-4 h-4 text-blue-400" />}
        {mesaj.kanal === 'SMS' && <Smartphone className="w-4 h-4 text-green-400" />}
        {mesaj.kanal === 'Portal' && <Globe className="w-4 h-4 text-purple-400" />}
        <span className="text-white">{mesaj.kanal}</span>
      </div>
    ),
    okunmaOrani: (
      <div className="flex items-center gap-2">
        <div className="text-sm">
          <div className="font-medium text-white">{mesaj.okunmaOrani}%</div>
          <div className="text-xs text-gray-500">{mesaj.okumaSayisi}/{mesaj.gonderimSayisi}</div>
        </div>
        <div className="w-12 h-12">
          <div className="relative w-full h-full">
            <svg className="transform -rotate-90 w-12 h-12">
              <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="none" className="text-gray-700" />
              <circle 
                cx="24" 
                cy="24" 
                r="20" 
                stroke="currentColor" 
                strokeWidth="4" 
                fill="none" 
                strokeDasharray={`${mesaj.okunmaOrani * 1.26} 126`}
                className={
                  mesaj.okunmaOrani >= 80 ? 'text-green-400' :
                  mesaj.okunmaOrani >= 50 ? 'text-amber-400' :
                  'text-red-400'
                }
              />
            </svg>
          </div>
        </div>
      </div>
    ),
    durum: (
      <Badge 
        variant={
          mesaj.durum === 'Gönderildi' ? 'success' :
          mesaj.durum === 'Okundu' ? 'info' :
          'warning'
        }
        className={
          mesaj.durum === 'Gönderildi' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
          mesaj.durum === 'Okundu' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
          'bg-amber-500/20 text-amber-400 border-amber-500/30'
        }
      >
        {mesaj.durum === 'Gönderildi' ? <Send className="w-3 h-3 mr-1" /> :
         mesaj.durum === 'Okundu' ? <MailOpen className="w-3 h-3 mr-1" /> :
         <PencilLine className="w-3 h-3 mr-1" />}
        {mesaj.durum}
      </Badge>
    ),
    islemler: (
      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => { setSelectedMesaj(mesaj); setIsModalOpen(true); }}>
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
            <MessagesSquare className="w-6 h-6 text-indigo-400" />
            Mesajlar
          </h1>
          <p className="text-gray-400 mt-1">İletişim yönetimi ve mesaj takibi</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
            Rapor İndir
          </Button>
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
            Yeni Mesaj
          </Button>
        </div>
      </div>

      {/* Özet Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
              <MessagesSquare className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-indigo-400">{stats.toplamMesaj}</div>
              <div className="text-sm text-gray-400">Toplam Mesaj</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Tüm iletiler</div>
        </Card>

        <Card className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-green-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Send className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{stats.gonderildi}</div>
              <div className="text-sm text-gray-400">Gönderildi</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">İletilenler</div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border-blue-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <MailOpen className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{stats.ortalamaOkunma}%</div>
              <div className="text-sm text-gray-400">Ortalama Okunma</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Etkileşim oranı</div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-amber-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <PencilLine className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-400">{stats.taslak}</div>
              <div className="text-sm text-gray-400">Taslak</div>
            </div>
          </div>
          <div className="text-xs text-gray-500">Hazırlananlar</div>
        </Card>
      </div>

      {/* Kanal Dağılımı ve Gönderen İstatistikleri */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Kanal Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Mail className="w-4 h-4" />E-posta</span>
                <span className="text-blue-400">{stats.eposta} mesaj</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${(stats.eposta / stats.toplamMesaj) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Smartphone className="w-4 h-4" />SMS</span>
                <span className="text-green-400">{stats.sms} mesaj</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${(stats.sms / stats.toplamMesaj) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400 flex items-center gap-2"><Globe className="w-4 h-4" />Portal</span>
                <span className="text-purple-400">{stats.portal} mesaj</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full" style={{ width: `${(stats.portal / stats.toplamMesaj) * 100}%` }} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Gönderen Bazında Dağılım" className="h-64">
          <div className="space-y-4 overflow-auto max-h-48">
            {gonderenler.map(gonderen => {
              const gonderenMesajlari = mesajData.filter(m => m.gonderen === gonderen);
              const gonderenGonderim = gonderenMesajlari.reduce((acc, m) => acc + m.gonderimSayisi, 0);
              return (
                <div key={gonderen} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <User className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm">{gonderen}</div>
                      <div className="text-xs text-gray-500">{gonderenMesajlari.length} mesaj • {gonderenGonderim} gönderim</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">{gonderenMesajlari.length}</div>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" 
                        style={{ width: `${(gonderenMesajlari.length / stats.toplamMesaj) * 100}%` }} 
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
              placeholder="Konu, alıcı veya gönderen ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select
              label="Kanal"
              value={kanalFilter}
              onChange={(e) => setKanalFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Kanallar' },
                ...kanallar.map(k => ({ value: k, label: k }))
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
              label="Gönderen"
              value={gonderenFilter}
              onChange={(e) => setGonderenFilter(e.target.value)}
              options={[
                { value: '', label: 'Tüm Gönderenler' },
                ...gonderenler.map(g => ({ value: g, label: g }))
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Mesaj Detayı" size="md">
        {selectedMesaj && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-semibold text-white">{selectedMesaj.konu}</h3>
                <p className="text-gray-400">{selectedMesaj.gonderen} • {selectedMesaj.alici}</p>
              </div>
              <Badge 
                variant={
                  selectedMesaj.durum === 'Gönderildi' ? 'success' :
                  selectedMesaj.durum === 'Okundu' ? 'info' :
                  'warning'
                }
                className="px-3 py-1"
              >
                {selectedMesaj.durum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Gönderen</div>
                <div className="font-medium text-white mt-1">{selectedMesaj.gonderen}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Alıcı</div>
                <div className="font-medium text-white mt-1">{selectedMesaj.alici}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Kanal</div>
                <div className="font-medium text-white mt-1">{selectedMesaj.kanal}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Tarih</div>
                <div className="font-medium text-white mt-1">{selectedMesaj.tarih}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Gönderim Sayısı</div>
                <div className="font-medium text-white mt-1">{selectedMesaj.gonderimSayisi}</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-sm text-gray-500">Okunma Oranı</div>
                <div className="font-medium text-white mt-1">{selectedMesaj.okunmaOrani}% ({selectedMesaj.okumaSayisi}/{selectedMesaj.gonderimSayisi})</div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Mesaj İçeriği</div>
              <div className="text-white whitespace-pre-wrap">{selectedMesaj.icerik}</div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-sm text-gray-500 mb-2">Açıklama</div>
              <div className="text-white">{selectedMesaj.aciklama}</div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Kapat</Button>
              <Button variant="secondary" leftIcon={<FileText className="w-4 h-4" />}>Rapor</Button>
              <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
