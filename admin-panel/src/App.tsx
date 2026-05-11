import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/features/auth/useAuth';
import { AuthGuard } from '@/features/auth/AuthGuard';
import { Layout } from '@/components/layout/Layout';
import LoginPage from '@/features/auth/LoginPage';
import DashboardPage from '@/features/dashboard/DashboardPage';

// Module Pages
import KullanicilarPage from '@/features/modules/kullanicilar/KullanicilarPage';
import RollerPage from '@/features/modules/roller/RollerPage';
import YetkilerPage from '@/features/modules/yetkiler/YetkilerPage';
import KullaniciRolPage from '@/features/modules/kullanici-rol/KullaniciRolPage';
import RolYetkiPage from '@/features/modules/rol-yetki/RolYetkiPage';
import IpBeyazListePage from '@/features/modules/ip-beyaz-liste/IpBeyazListePage';
import KimlikLoglariPage from '@/features/modules/kimlik-loglari/KimlikLoglariPage';
import KullaniciRizalariPage from '@/features/modules/kullanici-rizalari/KullaniciRizalariPage';
import VeriPolitikalariPage from '@/features/modules/veri-politikalari/VeriPolitikalariPage';
import VeriTalepleriPage from '@/features/modules/veri-talepleri/VeriTalepleriPage';
import UlkelerPage from '@/features/modules/ulkeler/UlkelerPage';
import SehirlerPage from '@/features/modules/sehirler/SehirlerPage';
import IlcelerPage from '@/features/modules/ilceler/IlcelerPage';
import MahallelerPage from '@/features/modules/mahalleler/MahallelerPage';
import SitelerPage from '@/features/modules/siteler/SitelerPage';
import EtaplarPage from '@/features/modules/etaplar/EtaplarPage';
import BloklarPage from '@/features/modules/bloklar/BloklarPage';
import BirimTipleriPage from '@/features/modules/birim-tipleri/BirimTipleriPage';
import BirimlerPage from '@/features/modules/birimler/BirimlerPage';
import OrtakAlanlarPage from '@/features/modules/ortak-alanlar/OrtakAlanlarPage';
import OtoparkAlanlariPage from '@/features/modules/otopark-alanlari/OtoparkAlanlariPage';
import DepolarPage from '@/features/modules/depolar/DepolarPage';
import KatPlanlariPage from '@/features/modules/kat-planlari/KatPlanlariPage';
import SakinlerPage from '@/features/modules/sakinler/SakinlerPage';
import AileUyeleriPage from '@/features/modules/aile-uyeleri/AileUyeleriPage';
import AraclarPage from '@/features/modules/araclar/AraclarPage';
import EvcilHayvanlarPage from '@/features/modules/evcil-hayvanlar/EvcilHayvanlarPage';
import ErisimKartlariPage from '@/features/modules/erisim-kartlari/ErisimKartlariPage';
import KiralamalarPage from '@/features/modules/kiralamalar/KiralamalarPage';
import MulkSahipleriPage from '@/features/modules/mulk-sahipleri/MulkSahipleriPage';
import AidatlarPage from '@/features/modules/aidatlar/AidatlarPage';
import AidatTahakkuklariPage from '@/features/modules/aidat-tahakkuklari/AidatTahakkuklariPage';
import OdemelerPage from '@/features/modules/odemeler/OdemelerPage';
import FaturalarPage from '@/features/modules/faturalar/FaturalarPage';
import GiderlerPage from '@/features/modules/giderler/GiderlerPage';
import BankaHesaplariPage from '@/features/modules/banka-hesaplari/BankaHesaplariPage';
import AvukatlarPage from '@/features/modules/avukatlar/AvukatlarPage';
import HukukiTakiplerPage from '@/features/modules/hukuki-takipler/HukukiTakiplerPage';
import TedarikcilerPage from '@/features/modules/tedarikciler/TedarikcilerPage';
import DuyurularPage from '@/features/modules/duyurular/DuyurularPage';
import MesajlarPage from '@/features/modules/mesajlar/MesajlarPage';
import BildirimLoglariPage from '@/features/modules/bildirim-loglari/BildirimLoglariPage';
import BakimPlanlariPage from '@/features/modules/bakim-planlari/BakimPlanlariPage';
import BakimSozlesmeleriPage from '@/features/modules/bakim-sozlesmeleri/BakimSozlesmeleriPage';
import EksikliklerPage from '@/features/modules/eksiklikler/EksikliklerPage';
import StoklarPage from '@/features/modules/stoklar/StoklarPage';
import GorevlerPage from '@/features/modules/gorevler/GorevlerPage';
import PersonellerPage from '@/features/modules/personeller/PersonellerPage';
import VardiyalarPage from '@/features/modules/vardiyalar/VardiyalarPage';
import DevriyeLoglariPage from '@/features/modules/devriye-loglari/DevriyeLoglariPage';
import GirisKayitlariPage from '@/features/modules/giris-kayitlari/GirisKayitlariPage';
import ZiyaretciKayitlariPage from '@/features/modules/ziyaretci-kayitlari/ZiyaretciKayitlariPage';
import IzinTalepleriPage from '@/features/modules/izin-talepleri/IzinTalepleriPage';
import AnketlerPage from '@/features/modules/anketler/AnketlerPage';
import AnketSorulariPage from '@/features/modules/anket-sorulari/AnketSorulariPage';
import GenelToplantilarPage from '@/features/modules/genel-toplantilar/GenelToplantilarPage';
import OylamalarPage from '@/features/modules/oylamalar/OylamalarPage';
import EnerjiSayaclariPage from '@/features/modules/enerji-sayaclari/EnerjiSayaclariPage';
import JeneratorLoglariPage from '@/features/modules/jenerator-loglari/JeneratorLoglariPage';
import SayacOkumalariPage from '@/features/modules/sayac-okumalari/SayacOkumalariPage';
import TesislerPage from '@/features/modules/tesisler/TesislerPage';
import RezervasyonlarPage from '@/features/modules/rezervasyonlar/RezervasyonlarPage';
import SosyalEtkinliklerPage from '@/features/modules/sosyal-etkinlikler/SosyalEtkinliklerPage';
import IotCihazlariPage from '@/features/modules/iot-cihazlari/IotCihazlariPage';
import IotUyarilariPage from '@/features/modules/iot-uyarilari/IotUyarilariPage';
import DenetimLoglariPage from '@/features/modules/denetim-loglari/DenetimLoglariPage';
import SistemAyarlariPage from '@/features/modules/sistem-ayarlari/SistemAyarlariPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/*"
            element={
              <AuthGuard>
                <LayoutWrapper />
              </AuthGuard>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

function LayoutWrapper() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />

        {/* Kullanıcı Yönetimi */}
        <Route path="/kullanicilar" element={<KullanicilarPage />} />
        <Route path="/roller" element={<RollerPage />} />
        <Route path="/yetkiler" element={<YetkilerPage />} />
        <Route path="/kullanici-rol" element={<KullaniciRolPage />} />
        <Route path="/rol-yetki" element={<RolYetkiPage />} />
        <Route path="/ip-beyaz-liste" element={<IpBeyazListePage />} />
        <Route path="/kimlik-loglari" element={<KimlikLoglariPage />} />
        <Route path="/kullanici-rizalari" element={<KullaniciRizalariPage />} />
        <Route path="/veri-politikalari" element={<VeriPolitikalariPage />} />
        <Route path="/veri-talepleri" element={<VeriTalepleriPage />} />

        {/* Coğrafya */}
        <Route path="/ulkeler" element={<UlkelerPage />} />
        <Route path="/sehirler" element={<SehirlerPage />} />
        <Route path="/ilceler" element={<IlcelerPage />} />
        <Route path="/mahalleler" element={<MahallelerPage />} />

        {/* Site Yapısı */}
        <Route path="/siteler" element={<SitelerPage />} />
        <Route path="/etaplar" element={<EtaplarPage />} />
        <Route path="/bloklar" element={<BloklarPage />} />
        <Route path="/birim-tipleri" element={<BirimTipleriPage />} />
        <Route path="/birimler" element={<BirimlerPage />} />
        <Route path="/ortak-alanlar" element={<OrtakAlanlarPage />} />
        <Route path="/otopark-alanlari" element={<OtoparkAlanlariPage />} />
        <Route path="/depolar" element={<DepolarPage />} />
        <Route path="/kat-planlari" element={<KatPlanlariPage />} />

        {/* Sakin Yönetimi */}
        <Route path="/sakinler" element={<SakinlerPage />} />
        <Route path="/aile-uyeleri" element={<AileUyeleriPage />} />
        <Route path="/araclar" element={<AraclarPage />} />
        <Route path="/evcil-hayvanlar" element={<EvcilHayvanlarPage />} />
        <Route path="/erisim-kartlari" element={<ErisimKartlariPage />} />
        <Route path="/kiralamalar" element={<KiralamalarPage />} />
        <Route path="/mulk-sahipleri" element={<MulkSahipleriPage />} />

        {/* Muhasebe */}
        <Route path="/aidatlar" element={<AidatlarPage />} />
        <Route path="/aidat-tahakkuklari" element={<AidatTahakkuklariPage />} />
        <Route path="/odemeler" element={<OdemelerPage />} />
        <Route path="/faturalar" element={<FaturalarPage />} />
        <Route path="/giderler" element={<GiderlerPage />} />
        <Route path="/banka-hesaplari" element={<BankaHesaplariPage />} />
        <Route path="/avukatlar" element={<AvukatlarPage />} />
        <Route path="/hukuki-takipler" element={<HukukiTakiplerPage />} />
        <Route path="/tedarikciler" element={<TedarikcilerPage />} />

        {/* İletişim */}
        <Route path="/duyurular" element={<DuyurularPage />} />
        <Route path="/mesajlar" element={<MesajlarPage />} />
        <Route path="/bildirim-loglari" element={<BildirimLoglariPage />} />

        {/* Teknik Bakım */}
        <Route path="/bakim-planlari" element={<BakimPlanlariPage />} />
        <Route path="/bakim-sozlesmeleri" element={<BakimSozlesmeleriPage />} />
        <Route path="/eksiklikler" element={<EksikliklerPage />} />
        <Route path="/stoklar" element={<StoklarPage />} />
        <Route path="/gorevler" element={<GorevlerPage />} />

        {/* Güvenlik */}
        <Route path="/personeller" element={<PersonellerPage />} />
        <Route path="/vardiyalar" element={<VardiyalarPage />} />
        <Route path="/devriye-loglari" element={<DevriyeLoglariPage />} />
        <Route path="/giris-kayitlari" element={<GirisKayitlariPage />} />
        <Route path="/ziyaretci-kayitlari" element={<ZiyaretciKayitlariPage />} />
        <Route path="/izin-talepleri" element={<IzinTalepleriPage />} />

        {/* Anket & Topluluk */}
        <Route path="/anketler" element={<AnketlerPage />} />
        <Route path="/anket-sorulari" element={<AnketSorulariPage />} />
        <Route path="/genel-toplantilar" element={<GenelToplantilarPage />} />
        <Route path="/oylamalar" element={<OylamalarPage />} />

        {/* Enerji */}
        <Route path="/enerji-sayaclari" element={<EnerjiSayaclariPage />} />
        <Route path="/jenerator-loglari" element={<JeneratorLoglariPage />} />
        <Route path="/sayac-okumalari" element={<SayacOkumalariPage />} />

        {/* Sosyal & Hizmet */}
        <Route path="/tesisler" element={<TesislerPage />} />
        <Route path="/rezervasyonlar" element={<RezervasyonlarPage />} />
        <Route path="/sosyal-etkinlikler" element={<SosyalEtkinliklerPage />} />

        {/* Akıllı Bina */}
        <Route path="/iot-cihazlari" element={<IotCihazlariPage />} />
        <Route path="/iot-uyarilari" element={<IotUyarilariPage />} />
        <Route path="/denetim-loglari" element={<DenetimLoglariPage />} />
        <Route path="/sistem-ayarlari" element={<SistemAyarlariPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
