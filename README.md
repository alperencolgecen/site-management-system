# SiteYonetimSistemi API

ASP.NET Core 8.0 ile geliştirilmiş kapsamlı site yönetim sistemi backend API'si.

## Kurulum

### 1. Gereksinimler
- .NET 8.0 SDK
- SQL Server 2019 veya üzeri
- Visual Studio 2022 veya VS Code

### 2. Veritabanı Kurulumu

```bash
# SQL Server Management Studio veya VS Code'da çalıştır:
# 1. SiteYonetimSistemi.API/Database/VT-Olusturma-Kullanma.sql
# 2. Diğer SQL dosyalarını sırayla çalıştır (01_, 02_, ...)
```

### 3. Uygulama Ayarları

`appsettings.json` dosyasında connection string'i düzenleyin:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=SiteYonetimSistemi;Trusted_Connection=True;TrustServerCertificate=True;"
  },
  "JwtSettings": {
    "SecretKey": "SiteYonetimSistemi_SuperSecret_Key_2024_Min32Chars!",
    "Issuer": "SiteYonetimSistemi",
    "Audience": "SiteYonetimSistemiClient",
    "AccessTokenExpirationMinutes": "60",
    "RefreshTokenExpirationDays": "7"
  }
}
```

### 4. Çalıştırma

```bash
cd SiteYonetimSistemi.API
dotnet restore
dotnet run
```

Swagger UI: `https://localhost:5001/swagger`

## Varsayılan Admin Kullanıcı

- **Email:** admin@siteyonetim.com
- **Şifre:** Admin123!

## Mimari

**N-Katmanlı Mimari:**

```
API (Controllers)
    ↓
Service Layer (Business Logic)
    ↓
Repository Layer (Data Access)
    ↓
Data Layer (Entity Framework Core)
```

## Modüller

| Modül | Açıklama |
|-------|----------|
| **Site Yapısı** | Site, Etap, Blok, Birim, Ortak Alanlar |
| **Kiracı Yönetimi** | Sakinler, Mülkiyetler, Kiralamalar, Aile Üyeleri, Araçlar |
| **Muhasebe** | Aidat, Ödemeler, Faturalar, Giderler, Banka Hesapları |
| **Güvenlik** | Personel, Giriş Kayıtları, Ziyaretçi Yönetimi, Devriye |
| **Teknik Bakım** | Bakım Talepleri, İş Emirleri, Bakım Planları, Demirbaşlar |
| **Enerji Yönetimi** | Sayaçlar, Okumalar, Jeneratör Kayıtları |
| **Akilli Bina** | IoT Cihazlar, Sensörler, Uyarılar |
| **Rezervasyon** | Tesisler, Rezervasyonlar, Üyelik Paketleri |
| **İletişim** | Duyurular, Mesajlar, Bildirimler |
| **Anket & Toplantı** | Anketler, Sorular, Toplantılar, Oylamalar |
| **Operasyonel** | Kargo Takibi, Kayıp Eşya, Etkinlikler |
| **Sistem** | Kullanıcılar, Roller, Yetkiler, Denetim Logları |

## Özellikler

- ✅ JWT Authentication & Refresh Token
- ✅ Rol bazlı yetkilendirme (RBAC)
- ✅ FluentValidation ile input validasyonu
- ✅ AutoMapper ile DTO mapping
- ✅ Soft Delete (Silinen veriler veritabanında kalır)
- ✅ Audit Logging (Denetim kayıtları)
- ✅ Rate Limiting (Dakikada 100 istek/IPs)
- ✅ Pagination (Sayfalama)
- ✅ Serilog ile structured logging
- ✅ Swagger/OpenAPI dokümantasyonu
- ✅ CORS desteği
- ✅ Response Compression

## API Test

Postman collection: `SiteYonetimSistemi.API/postman_collection.json`

Import edip `{{baseUrl}}`, `{{accessToken}}` ve `{{refreshToken}}` değişkenlerini ayarlayın.

## Güvenlik

- Şifreler BCrypt ile hashlenir
- JWT token'lar 60 dakika geçerlidir
- Refresh token'lar 7 gün geçerlidir
- IP başına rate limiting uygulanır
- XSS ve CSRF koruması

## Lisans

MIT License

