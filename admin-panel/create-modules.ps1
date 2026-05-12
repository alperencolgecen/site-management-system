$modules = @(
  @("kullanicilar", "KullanicilarPage", "Kullanıcılar"),
  @("roller", "RollerPage", "Roller"),
  @("yetkiler", "YetkilerPage", "Yetkiler"),
  @("kullanici-rol", "KullaniciRolPage", "Kullanıcı-Rol Atamaları"),
  @("rol-yetki", "RolYetkiPage", "Rol-Yetki Atamaları"),
  @("ip-beyaz-liste", "IpBeyazListePage", "IP Beyaz Liste"),
  @("kimlik-loglari", "KimlikLoglariPage", "Kimlik Logları"),
  @("kullanici-rizalari", "KullaniciRizalariPage", "Kullanıcı Rızaları"),
  @("veri-politikalari", "VeriPolitikalariPage", "Veri Politikaları"),
  @("veri-talepleri", "VeriTalepleriPage", "Veri Talepleri"),
  @("ulkeler", "UlkelerPage", "Ülkeler"),
  @("sehirler", "SehirlerPage", "Şehirler"),
  @("ilceler", "IlcelerPage", "İlçeler"),
  @("mahalleler", "MahallelerPage", "Mahalleler"),
  @("siteler", "SitelerPage", "Siteler"),
  @("etaplar", "EtaplarPage", "Etaplar"),
  @("bloklar", "BloklarPage", "Bloklar"),
  @("birim-tipleri", "BirimTipleriPage", "Birim Tipleri"),
  @("birimler", "BirimlerPage", "Birimler"),
  @("ortak-alanlar", "OrtakAlanlarPage", "Ortak Alanlar"),
  @("otopark-alanlari", "OtoparkAlanlariPage", "Otopark Alanları"),
  @("depolar", "DepolarPage", "Depolar"),
  @("kat-planlari", "KatPlanlariPage", "Kat Planları"),
  @("sakinler", "SakinlerPage", "Sakinler"),
  @("aile-uyeleri", "AileUyeleriPage", "Aile Üyeleri"),
  @("araclar", "AraclarPage", "Araçlar"),
  @("evcil-hayvanlar", "EvcilHayvanlarPage", "Evcil Hayvanlar"),
  @("erisim-kartlari", "ErisimKartlariPage", "Erişim Kartları"),
  @("kiralamalar", "KiralamalarPage", "Kiralamalar"),
  @("mulk-sahipleri", "MulkSahipleriPage", "Mülk Sahipleri"),
  @("aidatlar", "AidatlarPage", "Aidatlar"),
  @("aidat-tahakkuklari", "AidatTahakkuklariPage", "Aidat Tahakkukları"),
  @("odemeler", "OdemelerPage", "Ödemeler"),
  @("faturalar", "FaturalarPage", "Faturalar"),
  @("giderler", "GiderlerPage", "Giderler"),
  @("banka-hesaplari", "BankaHesaplariPage", "Banka Hesapları"),
  @("avukatlar", "AvukatlarPage", "Avukatlar"),
  @("hukuki-takipler", "HukukiTakiplerPage", "Hukuki Takipler"),
  @("tedarikciler", "TedarikcilerPage", "Tedarikçiler"),
  @("duyurular", "DuyurularPage", "Duyurular"),
  @("mesajlar", "MesajlarPage", "Mesajlar"),
  @("bildirim-loglari", "BildirimLoglariPage", "Bildirim Logları"),
  @("bakim-planlari", "BakimPlanlariPage", "Bakım Planları"),
  @("bakim-sozlesmeleri", "BakimSozlesmeleriPage", "Bakım Sözleşmeleri"),
  @("eksiklikler", "EksikliklerPage", "Eksiklikler"),
  @("stoklar", "StoklarPage", "Stoklar"),
  @("gorevler", "GorevlerPage", "Görevler"),
  @("personeller", "PersonellerPage", "Personeller"),
  @("vardiyalar", "VardiyalarPage", "Vardiyalar"),
  @("devriye-loglari", "DevriyeLoglariPage", "Devriye Logları"),
  @("giris-kayitlari", "GirisKayitlariPage", "Giriş Kayıtları"),
  @("ziyaretci-kayitlari", "ZiyaretciKayitlariPage", "Ziyaretçi Kayıtları"),
  @("izin-talepleri", "IzinTalepleriPage", "İzin Talepleri"),
  @("anketler", "AnketlerPage", "Anketler"),
  @("anket-sorulari", "AnketSorulariPage", "Anket Soruları"),
  @("genel-toplantilar", "GenelToplantilarPage", "Genel Toplantılar"),
  @("oylamalar", "OylamalarPage", "Oylamalar"),
  @("enerji-sayaclari", "EnerjiSayaclariPage", "Enerji Sayaçları"),
  @("jenerator-loglari", "JeneratorLoglariPage", "Jeneratör Logları"),
  @("sayac-okumalari", "SayacOkumalariPage", "Sayaç Okumaları"),
  @("tesisler", "TesislerPage", "Tesisler"),
  @("rezervasyonlar", "RezervasyonlarPage", "Rezervasyonlar"),
  @("sosyal-etkinlikler", "SosyalEtkinliklerPage", "Sosyal Etkinlikler"),
  @("iot-cihazlari", "IotCihazlariPage", "IoT Cihazları"),
  @("iot-uyarilari", "IotUyarilariPage", "IoT Uyarıları"),
  @("denetim-loglari", "DenetimLoglariPage", "Denetim Logları"),
  @("sistem-ayarlari", "SistemAyarlariPage", "Sistem Ayarları")
)

$baseDir = "src/features/modules"

foreach ($mod in $modules) {
  $dir = $mod[0]
  $pageName = $mod[1]
  $displayName = $mod[2]
  $fullDir = Join-Path $baseDir $dir

  if (!(Test-Path $fullDir)) {
    New-Item -ItemType Directory -Path $fullDir -Force | Out-Null
  }

  $content = @"
import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function $pageName() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'ad', title: 'Ad' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, ad: 'Örnek Kayıt 1', durum: 'Aktif' },
    { id: 2, ad: 'Örnek Kayıt 2', durum: 'Pasif' },
    { id: 3, ad: 'Örnek Kayıt 3', durum: 'Aktif' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">$displayName</h1>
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
"@

  $filePath = Join-Path $fullDir "$pageName.tsx"
  Set-Content -Path $filePath -Value $content -Encoding UTF8
  Write-Host "Created $filePath"
}

Write-Host "Done creating 67 module pages!"
