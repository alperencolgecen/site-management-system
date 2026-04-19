# Backend Eksiklikler Listesi

Bu doküman SiteYonetimSistemi.API projesindeki tüm eksiklikleri, eksik implementasyonları ve yapılması gereken geliştirmeleri kapsamlı bir şekilde listeler.

## 📊 GENEL İSTATİSTİK

| Bileşen | Mevcut | Toplam | Eksik |
|---------|--------|--------|-------|
| Model Sınıfları | ~148 | ~148 | - |
| DbSet (AppDbContext) | ~125 | ~148 | ~23 |
| Entity Configuration | 11 | ~125 | **114** |
| Repository Interface | 5 | ~125 | **120** |
| Repository Concrete | 5 | ~125 | **120** |
| Service Interface | 55 | ~125 | **70** |
| Service Concrete | 44 | ~125 | **81** |
| Controller | ~45 | ~125 | **80** |
| FluentValidator | 7 | ~150+ | **143+** |
| DTO Sınıfları | ~168 | ~300+ | **132+** |

---

## 🔴 KRİTİK EKSİKLİKLER (Acil Yapılmalı)

### 1. Veritabanı İlişkilendirmeleri (Entity Configurations)

**Mevcut:** 11 adet (AidatTahakkuk, Arac, BakimTalep, DenetimLog, Fatura, GirisKayit, HesapBakiyeGunluk, Odeme, Sakin, Site)

**Eksik:** ~114 adet FluentAPI konfigürasyonu

Her entity için şunlar tanımlanmalı:
- **Foreign Key ilişkileri** (HasOne, WithMany, HasForeignKey)
- **Indexes** (HasIndex) - performans için kritik
- **Unique constraints** (IsUnique)
- **Cascade delete kuralları** (OnDelete)
- **Column constraints** (MaxLength, Required, DefaultValue)
- **Precision** (decimal alanlar için)
- **Check constraints** (veri bütünlüğü için)

**Örnek Eksik Konfigürasyonlar:**
```csharp
// KullaniciYetki modülü
KullaniciConfiguration      // FK: Roller, RefreshTokenlar
RolConfiguration            // FK: RolYetkileri, KullaniciRolleri
YetkiConfiguration          // FK: RolYetkileri
KullaniciRolConfiguration   // Composite PK zaten tanımlı ama FK ilişkileri yok
RolYetkiConfiguration       // Composite PK tanımlı ama FK ilişkileri yok

// SiteYapisi modülü
EtapConfiguration           // FK: Siteler, Bloklar
BlokConfiguration           // FK: Siteler, Etaplar, Birimler
BirimConfiguration          // FK: Bloklar, Siteler, BirimTipleri
BirimTipiConfiguration      // FK: Birimler
OrtakAlanConfiguration      // FK: Siteler, Bloklar
OtoparkAlaniConfiguration   // FK: Siteler, Bloklar
DepoConfiguration           // FK: Siteler, Bloklar
KatPlanConfiguration        // FK: Bloklar

// KiraciYonetimi modülü
SakinConfiguration          // Mevcut ama eksikleri var
MulkIyesiConfiguration      // FK: Sakinler, Birimler
KiralamaConfiguration       // FK: Birimler, Sakinler
TasinmaKayitConfiguration   // FK: Birimler, Sakinler
AileUyesiConfiguration      // FK: Sakinler
AracConfiguration           // Mevcut ama eksikleri var
ErisimKartiConfiguration    // FK: Sakinler
EvcilHayvanConfiguration    // FK: Sakinler

// Muhasebe modülü (TAMAMEN EKSİK)
HesapPlanConfiguration, MaliYilConfiguration, AidatKategoriConfiguration,
BankaHesapConfiguration, KasaSandikConfiguration, TedarikciConfiguration,
TedarikciSozlesmeConfiguration, GiderKategoriConfiguration, FaturaConfiguration,
FaturaOdemeConfiguration, GiderConfiguration, GiderDagitimConfiguration,
BankaIslemConfiguration, KasaIslemConfiguration, YevmiyeFisConfiguration,
YevmiyeSatirConfiguration, ButcePlanConfiguration, VergiTanimConfiguration,
IndirimKuralConfiguration, GecikmeFaizKuralConfiguration, GecikmeFaizTahakkukConfiguration,
AvukatConfiguration, HukukiTakipConfiguration, IcraDosyaConfiguration,
HukukiIhtarConfiguration, BorcTakipConfiguration, BorcTaksitlendirmeConfiguration,
OdemePlanConfiguration, HesapBakiyeGunlukConfiguration (var ama tam değil)

// Guvenlik modülü (TAMAMEN EKSİK)
DepartmanConfiguration, PersonelConfiguration, VardiyaConfiguration,
PersonelProgramConfiguration, YoklamaKayitConfiguration, IzinTalepConfiguration,
GirisKapiConfiguration, GirisKayitConfiguration (var ama tam değil), 
PlakaTanimaOlayConfiguration, ZiyaretciKayitConfiguration, MisafirConfiguration,
ZiyaretciKaraListeConfiguration, DevriyeRotaConfiguration, DevriyeLogConfiguration,
VardiyaDevirLogConfiguration

// TeknikBakim modülü (TAMAMEN EKSİK)
DemirbasConfiguration, BakimKategoriConfiguration, BakimTalepConfiguration (var ama tam değil),
TalepYorumConfiguration, IsEmriConfiguration, IsEmriParcaConfiguration,
BakimPlanConfiguration, BakimLogConfiguration, YedekParcaKategoriConfiguration,
YedekParcaConfiguration, YedekParcaIslemConfiguration, SarfMalzemeConfiguration,
SarfMalzemeIslemConfiguration, SLATanimConfiguration, CihazBakimLogConfiguration

// Enerji modülü (TAMAMEN EKSİK)
EnerjiSayacConfiguration, SayacOkumConfiguration, EnerjiFiyatConfiguration,
JeneratorLogConfiguration

// AkilliBina modülü (TAMAMEN EKSİK)
IOTCihazConfiguration, IOTUyariConfiguration, IOTCihazLogConfiguration

// Rezervasyon modülü (TAMAMEN EKSİK)
TesisConfiguration, RezervasyonConfiguration, UyelikPaketConfiguration,
TesisUyelikConfiguration, EkipmanKatalogConfiguration, EkipmanKiralamaConfiguration

// Iletisim modülü (TAMAMEN EKSİK)
DuyuruConfiguration, DuyuruOkumaKayitConfiguration, MesajConfiguration,
BildirimSablonConfiguration, BildirimLogConfiguration, BultenConfiguration

// Anket modülü (TAMAMEN EKSİK)
OylamaSistemConfiguration, OylamaSecenekConfiguration, OylAmaConfiguration,
AnketModelConfiguration, AnketSoruConfiguration, AnketCevapConfiguration,
AnketGeriBildirimConfiguration, GenelToplantiConfiguration, ToplantiKararConfiguration,
YonetimKuruluToplantiConfiguration, YonetimKuruluKararConfiguration

// Operasyonel modülü (TAMAMEN EKSİK)
KargoTeslimatConfiguration, AnahtarLogConfiguration, KayipBuluntuConfiguration,
OlayConfiguration, HizmetSaglayiciConfiguration, YardimMasasiMakaleConfiguration,
SSSConfiguration, SosyalEtkinlikConfiguration, EtkinlikKatilimciConfiguration,
BelgeKasasiConfiguration, BelgeSablonConfiguration, EpostaSablonConfiguration

// Sistem modülü (TAMAMEN EKSİK)
SistemAyarConfiguration, DenetimLogConfiguration (var ama tam değil),
ApiAnahtarConfiguration, ApiEntegrasyonConfiguration, EntegrasyonLogConfiguration,
RaporTanimConfiguration, IhracatIthalatLogConfiguration, YedeklemeLogConfiguration,
SistemSaglikLogConfiguration

// Cografya modülü (TAMAMEN EKSİK)
UlkeConfiguration, SehirConfiguration, IlceConfiguration, MahalleConfiguration

// Auth modülü (TAMAMEN EKSİK)
RefreshTokenConfiguration, KimlikDogrulamaLogConfiguration, IpBeyazListeConfiguration,
KullaniciRizaConfiguration, VeriSaklamaPolitikaConfiguration, KisiselVeriTalepConfiguration
```

### 2. Repository Pattern Tamamlanması

**Mevcut:** 5 adet (GenericRepository, AidatRepository, BakimTalepRepository, RezervasyonRepository, SakinRepository)

**Eksik:** ~120 adet özel repository

Her entity için:
- `IXxxRepository` interface (IRepository'den türeyen)
- `XxxRepository` concrete implementasyonu
- Özel query metodları (GetByXxx, GetActiveXxx, vb.)

### 3. Service Layer Tamamlanması

**Mevcut:** 55 interface, 44 concrete

**Eksik:** 11 service implementasyonu ve 70 yeni service interface

Örnek eksik implementasyonlar:
- IEnerjiSayacService (interface var, concrete yok)
- IIzinTalepService (interface var, concrete yok)
- IJeneratorLogService (interface var, concrete yok)
- IIOTCihazService (interface var, concrete yok)
- IIOTUyariService (interface var, concrete yok)
- ISayacOkumService (interface var, concrete yok)
- IYedekParcaService (interface var, concrete yok)
- IVardiyaService (interface var, concrete yok)
- IDuyuruService (interface var, concrete yok - controller kullanıyor ama concrete yok)
- IMesajService (interface var, concrete yok)
- IOylamaService (interface var, concrete yok)

### 4. Controller Eksiklikleri

**Mevcut:** ~45 controller

**Eksik:** ~80 controller

Örnek eksik controller'lar:
```
// Muhasebe
HesapPlanController, MaliYilController, AidatKategoriController,
BankaHesapController, KasaSandikController, TedarikciController,
TedarikciSozlesmeController, GiderKategoriController, FaturaOdemeController,
GiderController, GiderDagitimController, BankaIslemController, KasaIslemController,
YevmiyeFisController, YevmiyeSatirController, ButcePlanController,
VergiTanimController, IndirimKuralController, GecikmeFaizKuralController,
GecikmeFaizTahakkukController, AvukatController, HukukiTakipController,
IcraDosyaController, HukukiIhtarController, BorcTakipController,
BorcTaksitlendirmeController, OdemePlanController, HesapBakiyeGunlukController

// Guvenlik
DepartmanController, YoklamaKayitController, IzinTalepController,
GirisKapiController, PlakaTanimaOlayController, MisafirController,
ZiyaretciKaraListeController, DevriyeRotaController, DevriyeLogController,
VardiyaDevirLogController

// TeknikBakim
DemirbasController, BakimKategoriController, TalepYorumController,
IsEmriController, IsEmriParcaController, BakimPlanController, BakimLogController,
YedekParcaKategoriController, YedekParcaController, YedekParcaIslemController,
SarfMalzemeController, SarfMalzemeIslemController, SLATanimController,
CihazBakimLogController

// Enerji
EnerjiFiyatController, JeneratorLogController

// AkilliBina
IOTCihazController (yarım), IOTUyariController (yarım), IOTCihazLogController

// Rezervasyon
UyelikPaketController, TesisUyelikController, EkipmanKatalogController,
EkipmanKiralamaController

// Iletisim
DuyuruOkumaKayitController, BildirimSablonController, BildirimLogController,
BultenController

// Anket
OylamaSistemController, OylamaSecenekController, OylAmaController,
AnketCevapController, AnketGeriBildirimController, GenelToplantiController,
ToplantiKararController, YonetimKuruluToplantiController, YonetimKuruluKararController

// Operasyonel
AnahtarLogController, OlayController, HizmetSaglayiciController,
YardimMasasiMakaleController, SSSController, EtkinlikKatilimciController,
BelgeKasasiController, BelgeSablonController, EpostaSablonController

// Sistem
SistemAyarController, ApiAnahtarController, ApiEntegrasyonController,
EntegrasyonLogController, RaporTanimController, IhracatIthalatLogController,
YedeklemeLogController, SistemSaglikLogController

// Cografya
UlkeController, SehirController, IlceController, MahalleController

// Auth
RefreshTokenController, KimlikDogrulamaLogController, IpBeyazListeController,
KullaniciRizaController, VeriSaklamaPolitikaController, KisiselVeriTalepController
```

### 5. FluentValidation Validatörleri

**Mevcut:** 7 adet

**Eksik:** ~143+ adet DTO validatörü

Her CreateDto ve UpdateDto için validatör yazılmalı:
- Tüm alanların kuralları (Required, MaxLength, Range, vb.)
- Özel business kuralları (örn: BitisTarihi > BaslangicTarihi)
- Unique kontrolleri (DB'de var mı?)
- Format validasyonları (email, telefon, TC Kimlik No, vb.)

---

## 🟠 ORTA ÖNCELİKLİ EKSİKLİKLER

### 6. DTO Sınıfları

**Mevcut:** ~168 adet

**Eksik:** ~132+ adet DTO

Her entity için eksik DTO'lar:
- **CreateDto** - Insert işlemleri için
- **UpdateDto** - Update işlemleri için  
- **ResponseDto** - API response'ları için (detaylı)
- **ListDto** - Liste görünümleri için (özet)
- **FilterDto** - Filtreleme parametreleri için
- **BulkDto** - Toplu işlemler için

### 7. AutoMapper Profile'ları

**Durum:** AutoMapper kullanılıyor ama profiller eksik

Her modül için MapProfile oluşturulmalı:
```csharp
// Mevcut olmayan profiller:
KullaniciYetkiMappingProfile
MuhasebeMappingProfile
GuvenlikMappingProfile
TeknikBakimMappingProfile
EnerjiMappingProfile
AkilliBinaMappingProfile
RezervasyonMappingProfile
IletisimMappingProfile
AnketMappingProfile
OperasyonelMappingProfile
SistemMappingProfile
CografyaMappingProfile
```

### 8. Business Logic & Domain Services

**Eksikler:**
- Domain event'ler (MediatR veya benzeri)
- Business rule engine
- Transaction management (UnitOfWork pattern tamamlanmalı)
- Domain service'ler (sadece CRUD değil, business logic içeren)

### 9. Unit of Work Pattern

**Durum:** GenericRepository var ama UnitOfWork yok

```csharp
// Eksik:
public interface IUnitOfWork
{
    IGenericRepository<T> Repository<T>() where T : BaseEntity;
    Task<int> SaveChangesAsync();
    Task BeginTransactionAsync();
    Task CommitTransactionAsync();
    Task RollbackTransactionAsync();
}
```

### 10. Exception Handling & Result Pattern

**Durum:** Basic ExceptionMiddleware var ama Result Pattern yok

```csharp
// Eksik:
public class Result<T>
{
    public bool IsSuccess { get; set; }
    public T? Data { get; set; }
    public List<string> Errors { get; set; } = new();
    public int StatusCode { get; set; }
}
```

---

## 🟡 DÜŞÜK ÖNCELİKLİ EKSİKLİKLER (İleri Seviye)

### 11. Caching Layer

**Eksik:**
- Redis entegrasyonu
- In-memory caching
- Cache invalidation stratejisi
- Distributed cache implementasyonu

```csharp
// Eksik servisler:
ICacheService
RedisCacheService
MemoryCacheService
```

### 12. Background Jobs / Job Scheduler

**Eksik:**
- Hangfire veya Quartz.NET entegrasyonu
- Recurring job'lar:
  - Aidat tahakkuk otomatik oluşturma (aylık)
  - Gecikme faizi hesaplama (günlük)
  - Bakım planlarını kontrol etme (günlük)
  - Fatura hatırlatma bildirimleri
  - Rezervasyon hatırlatmaları
  - Veritabanı yedekleme
  - Rapor oluşturma

### 13. Real-time Communication (SignalR)

**Eksik:**
- SignalR Hub'lar:
  - BildirimHub (anlık bildirimler)
  - MesajHub (chat)
  - BakimTalepHub (canlı durum güncellemeleri)
  - RezervasyonHub (anlık rezervasyon durumu)
  - IoTHub (IoT cihaz verileri)

### 14. File Upload & Storage

**Eksik:**
- IFileStorageService
- LocalFileStorageService
- AzureBlobStorageService (opsiyonel)
- AWS S3 StorageService (opsiyonel)
- File upload controller'ları
- Image resize/processing
- Virus scanning

### 15. Notification Services

**Eksik:**
```csharp
// Email Service
IEmailService
SmtpEmailService
EmailTemplateService

// SMS Service  
ISMSService
TwilioSMSService
NetGsmSMSService

// Push Notification
IPushNotificationService
FirebasePushService
OneSignalService

// Bildirim Yönetimi
INotificationManager
```

### 16. Payment Gateway Integration

**Eksik:**
```csharp
IPaymentService
IPaymentProvider
IyzicoPaymentProvider
PayTRPaymentProvider
StripePaymentProvider (opsiyonel)
```

### 17. External API Integrations

**Eksik:**
- E-Devil entegrasyonu (TC Kimlik doğrulama)
- E-Fatura/E-Arşiv entegrasyonu
- Banka entegrasyonları (ekstre çekme)
- SMS provider entegrasyonları
- Email service provider entegrasyonları
- Cloud storage entegrasyonları

### 18. Search & Filtering

**Eksik:**
- Elasticsearch entegrasyonu (opsiyonel)
- Full-text search implementasyonu
- Advanced filtering (Dynamic LINQ)
- Faceted search
- Search suggestion/autocomplete

### 19. Reporting & Export

**Eksik:**
```csharp
IReportService
ExcelExportService
PdfExportService
RdlcReportService
```

Rapor türleri:
- Aidat tahakkuk raporu
- Ödeme raporu
- Borçlu listesi
- Gider raporu
- Personel vardiya raporu
- Bakım talep raporu
- Rezervasyon raporu
- Anket sonuç raporu

### 20. Health Checks & Monitoring

**Eksik:**
```csharp
// Health Checks
services.AddHealthChecks()
    .AddDbContextCheck<AppDbContext>()
    .AddCheck<RedisHealthCheck>("redis")
    .AddCheck<EmailServiceHealthCheck>("email");
```

### 21. API Versioning

**Durum:** Controller'larda `[ApiVersion]` attribute'ları eksik

```csharp
// Eksik konfigürasyon:
services.AddApiVersioning(options =>
{
    options.DefaultApiVersion = new ApiVersion(1, 0);
    options.AssumeDefaultVersionWhenUnspecified = true;
    options.ReportApiVersions = true;
});
```

### 22. Logging & Observability

**Durum:** Serilog var ama yapılandırma eksik

**Eksik:**
- Structured logging konfigürasyonu
- Log correlation ID
- Request/response logging
- Performance logging
- Audit log detaylandırması
- Application Insights (opsiyonel)

### 23. Security Enhancements

**Eksik:**
- API Key authentication (ApiAnahtar ile)
- IP whitelisting/blacklisting
- Request signing
- Data encryption (PII - hassas veriler için)
- HTTPS enforcement stricter
- Security headers (HSTS, CSP, vb.)

### 24. Data Migration & Seeding

**Durum:** Basic SeedData var ama eksikleri var

**Eksik Seed Data:**
- Tüm lookup tabloları (Ülkeler, Şehirler, İlçeler)
- Sistem ayarları (varsayılan değerler)
- Rapor tanımları
- E-posta şablonları
- Bildirim şablonları
- SLA tanımları
- Gecikme faiz kuralları
- İndirim kuralları

### 25. Localization (i18n)

**Eksik:**
- Resource files (.resx)
- IStringLocalizer implementasyonu
- Culture middleware
- RTL desteği (opsiyonel)

### 26. Documentation

**Eksik:**
- Swagger XML comments (tüm controller ve DTO'lar için)
- API documentation (Swashbuckle ile detaylandırma)
- Code documentation (XML comments)
- Architecture Decision Records (ADRs)
- Database schema diagram
- Sequence diagrams

### 27. Testing

**Eksik:**
```
Tests/
  ├── UnitTests/
  │   ├── Services/
  │   ├── Controllers/
  │   ├── Validators/
  │   └── Helpers/
  ├── IntegrationTests/
  │   ├── Database/
  │   ├── API/
  │   └── Authentication/
  └── FunctionalTests/
      └── EndToEnd/
```

Test türleri:
- Unit tests (xUnit/NUnit)
- Integration tests (TestServer ile)
- Repository tests (InMemory DB veya TestContainers)
- API tests (WebApplicationFactory)

### 28. CI/CD Pipeline

**Eksik:**
- GitHub Actions / Azure DevOps pipeline
- Docker/Docker Compose konfigürasyonu
- Kubernetes manifests (opsiyonel)
- Automated testing
- Deployment scripts

---

## 🔵 GELİŞMİŞ ÖZELLİKLER (V2.0 için)

### 29. Multi-tenancy

**Eksik:**
- Tenant isolation (her site için ayrı schema veya db)
- Tenant middleware
- Tenant-aware caching
- Tenant-aware logging

### 30. Event Sourcing (Opsiyonel)

**Eksik:**
- Event store implementasyonu
- Event versioning
- Projection handlers
- Event replay capability

### 31. CQRS Pattern

**Eksik:**
- Command handlers
- Query handlers
- Read/Write model ayrımı
- Event publishing

### 32. GraphQL API

**Eksik:**
- HotChocolate entegrasyonu
- GraphQL schema
- Resolvers
- DataLoader'lar

### 33. Machine Learning / AI

**Eksik:**
- ML.NET entegrasyonu
- Ödeme tahmini modeli
- Anomali tespiti (IoT verileri için)
- Churn prediction

---

## 📋 EKSİKLİKLERİN ÖNCELİK SIRALAMASI

### Sprint 1 (Kritik - Backend çalışması için zorunlu)
1. ✅ Tüm Entity Configurations (114 adet)
2. ✅ Tüm Repository Interface'leri (120 adet)
3. ✅ Tüm Repository Concrete'leri (120 adet)
4. ✅ Tüm Service Interface'leri (tamamlanacak)
5. ✅ Tüm Service Concrete'leri (tamamlanacak)
6. ✅ Tüm Controller'lar (80 adet)
7. ✅ FluentValidation validatörleri (143+ adet)
8. ✅ Tüm DTO'ların tamamlanması (132+ adet)

### Sprint 2 (Fonksiyonel)
9. AutoMapper Profile'ları
10. UnitOfWork pattern
11. Result pattern
12. Caching layer
13. Email service
14. SMS service
15. Push notification

### Sprint 3 (Operasyonel)
16. Background jobs (Hangfire)
17. SignalR real-time
18. File upload/storage
19. Payment integration
20. External API integrations

### Sprint 4 (Gelişmiş)
21. Reporting & export
22. Search & filtering
23. Health checks
24. API versioning
25. Testing infrastructure

### Sprint 5 (Production)
26. CI/CD pipeline
27. Docker & Kubernetes
28. Monitoring & alerting
29. Security hardening
30. Documentation

---

## 🎯 HIZLI BAŞLANGIÇ İÇİN ÖNERİLEN ADIMLAR

### Adım 1: Database Layer (1-2 hafta)
- Tüm Entity Configuration'ları yaz
- Migration oluştur ve veritabanını güncelle
- Index'leri ve constraint'leri ekle

### Adım 2: Repository Layer (1 hafta)
- GenericRepository'i genişlet
- Temel CRUD repository'leri oluştur
- Complex query repository'leri oluştur

### Adım 3: Service Layer (2-3 hafta)
- Tüm service interface'lerini tanımla
- Temel CRUD service'leri implemente et
- Business logic service'leri implemente et

### Adım 4: API Layer (2-3 hafta)
- Tüm controller'ları oluştur
- DTO'ları ve validatörleri tamamla
- Authentication/Authorization'ı tamamla

### Adım 5: Testing & Polish (1-2 hafta)
- Unit test'leri yaz
- Integration test'leri yaz
- Swagger dokümantasyonunu tamamla
- Performance optimizasyonu yap

---

## 📊 ZAMAN TAHMİNİ

| Sprint | Süre | İş Yükü |
|--------|------|---------|
| Sprint 1 | 4-6 hafta | ~1500 saat |
| Sprint 2 | 2-3 hafta | ~600 saat |
| Sprint 3 | 2-3 hafta | ~600 saat |
| Sprint 4 | 2 hafta | ~400 saat |
| Sprint 5 | 1-2 hafta | ~300 saat |
| **TOPLAM** | **11-16 hafta** | **~3400 saat** |

*(Tahmin: 1 senior developer full-time çalışma)*

---

## 📝 NOTLAR

- Bu liste proje tamamlandıkça güncellenmelidir
- Tamamlanan maddeler `[x]` ile işaretlenmelidir
- Yeni eksiklikler keşfedildikçe listeye eklenmelidir
- Her sprint sonrası bu doküman revize edilmelidir
