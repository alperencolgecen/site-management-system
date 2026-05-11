import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function JeneratorLoglariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'saat', title: 'Saat' },
    { key: 'durus', title: 'Jeneratör Duruş' },
    { key: 'calis', title: 'Jeneratör Çalış' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, tarih: '2024-01-15', saat: '14:30', durus: '14:30', calis: '14:35', durum: 'Normal' },
    { id: 2, tarih: '2024-01-14', saat: '09:15', durus: '09:15', calis: '09:20', durum: 'Normal' },
    { id: 3, tarih: '2024-01-13', saat: '20:00', durus: '20:00', calis: '20:05', durum: 'Arıza' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Jeneratör Logları</h1>
        <Button variant="primary"><Plus className="w-4 h-4" /> Yeni Ekle</Button>
      </div>
      <Card>
        <div className="flex items-center gap-4 mb-4">
          <Input
            placeholder="Ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Table columns={columns} data={data} />
      </Card>
    </div>
  );
}
