import { Link2, Layers, Shield, Users } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, rol: 'Site Yöneticisi', yetki: 'sakin.read', modul: 'Sakin Yönetimi', seviye: 'Tam', durum: 'Aktif' },
  { id: 2, rol: 'Site Yöneticisi', yetki: 'odemeler.write', modul: 'Muhasebe', seviye: 'Tam', durum: 'Aktif' },
  { id: 3, rol: 'Finans', yetki: 'fatura.approve', modul: 'Muhasebe', seviye: 'Onay', durum: 'Aktif' },
  { id: 4, rol: 'Güvenlik', yetki: 'ziyaretci.manage', modul: 'Güvenlik', seviye: 'Operasyon', durum: 'Aktif' },
  { id: 5, rol: 'Sakin', yetki: 'duyuru.read', modul: 'İletişim', seviye: 'Okuma', durum: 'Pasif' },
];

export default function RolYetkiPage() {
  return (
    <StandardModulePage
      title="Rol — Yetki Eşlemesi"
      subtitle="Satır bazlı çarpım tablosu gibi düşünün: rol × yetki kodu × modül."
      newButtonLabel="Eşleştirme ekle"
      accentColor="#c084fc"
      modalFieldPriority={['rol', 'yetki', 'modul', 'durum']}
      modalTitle="Yetki satırı"
      searchPlaceholder="Rol, yetki veya modül ara..."
      data={data}
      stats={[
        { label: 'Kural', value: data.length, icon: <Link2 className="w-4 h-4" /> },
        {
          label: 'Aktif',
          value: data.filter((r) => r.durum === 'Aktif').length,
          icon: <Shield className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        { label: 'Modül', value: new Set(data.map((r) => r.modul)).size, icon: <Layers className="w-4 h-4" /> },
        { label: 'Rol çeşidi', value: new Set(data.map((r) => r.rol)).size, icon: <Users className="w-4 h-4" /> },
      ]}
      filters={[
        { id: 'modul', label: 'modül', options: ['Sakin Yönetimi', 'Muhasebe', 'Güvenlik', 'İletişim'], match: (row, v) => row.modul === v },
        { id: 'durum', label: 'durum', options: ['Aktif', 'Pasif'], match: (row, v) => row.durum === v },
      ]}
      columns={[
        { key: 'rol', title: 'Rol', render: (row) => <span className="font-medium text-white">{String(row.rol)}</span> },
        { key: 'yetki', title: 'Yetki', render: (row) => <code className="text-xs text-sky-300/90">{String(row.yetki)}</code> },
        { key: 'modul', title: 'Modül' },
        { key: 'seviye', title: 'Kapsam' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
