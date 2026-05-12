import { Badge } from '@/components/ui/Badge';

const VARIANT_OVERRIDE: Record<string, 'success' | 'warning' | 'error' | 'info' | 'default'> = {
  İçeride: 'info',
  'Çıkış yapıldı': 'success',
  'Onay bekliyor': 'warning',
  Reddedildi: 'error',
  Planlandı: 'warning',
};

export function durumBadge(text: string) {
  const t = text.trim();
  const o = VARIANT_OVERRIDE[t];
  if (o) return <Badge variant={o}>{text}</Badge>;

  let variant: 'success' | 'warning' | 'error' | 'info' | 'default' = 'default';
  if (/^(aktif|onaylandı|tamamlandı|ödendi|başarılı|çözüldü|normal|okundu|yürürlükte|onaylı|iletildi|gönderildi|yayında|çevrimiçi)$/i.test(t)) variant = 'success';
  else if (/^(bekliyor|beklemede|planlı|uyarı|orta|inceleme|bekleyen|taslak|rezerve|rezerv|devam|kalibrasyon|kayıt açık|devam ediyor|inceleniyor|açık)$/i.test(t)) variant = 'warning';
  else if (/^(pasif|iptal|reddedildi|kapalı|kritik|silinmiş|arıza|yüksek|gecikmiş|başarısız|askıya alındı|çevrimdışı)$/i.test(t)) variant = 'error';
  else if (/^(bilgi|yeni|bilgilendirme|boş)$/i.test(t)) variant = 'info';
  else if (/^(arşiv|kapandı|geri çekildi)$/i.test(t)) variant = 'default';
  return <Badge variant={variant}>{text}</Badge>;
}
