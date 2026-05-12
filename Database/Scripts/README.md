# Site Yönetim Sistemi - Veritabanı Kurulumu

Bu klasör, Site Yönetim Sistemi veritabanının kurulumu için gerekli tüm SQL betiklerini içerir.

## Veritabanı Kurulumu

### 1. Ön Gereksinimler
- SQL Server 2019 veya üzeri (ya da Azure SQL Database)
- SQL Server Management Studio (SSMS) veya Azure Data Studio
- Yeterli disk alanı (en az 1GB)

### 2. Kurulum Adımları

#### Adım 1: Veritabanı Oluşturma
1. SQL Server Management Studio veya VS Code'da SQL Server'a bağlanın
2. `VT-Olusturma-Kullanma.sql` dosyasını çalıştırarak veritabanını oluşturun

#### Adım 2: Tablo Yapısının Oluşturulması
Aşağıdaki sırayla SQL dosyalarını çalıştırın:

1. **01_Cografya-Bilgileri.sql** - Ülke, il, ilçe, mahalle tabloları
2. **02_Site-Yapisi.sql** - Site, etap, blok, birim ve ortak alanlar
3. **03_Kullanici-Yetki.sql** - Kullanıcılar, roller ve yetkiler
4. **04_Kullanici-Politikalari.sql** - Şifre politikaları ve oturum ayarları
5. **05_Kiraci-Yonetimi.sql** - Sakinler, mülkiyetler, kiralamalar
6. **06_Muhasebe-Yonetimi.sql** - Aidat, ödemeler, faturalar, giderler
7. **07_Guvenlik-Erisim-Kontrolu.sql** - Personel, giriş kayıtları, ziyaretçiler
8. **08_Teknik-Bakim.sql** - Bakım talepleri, iş emirleri, demirbaşlar
9. **09_Enerji-Yonetimi.sql** - Sayaçlar, jeneratör kayıtları
10. **10_Akilli-Bina.sql** - IoT cihazlar, sensörler, uyarılar
11. **11_Iletisim-Ve-Duyurular.sql** - Duyurular, mesajlar, bildirimler
12. **12_Tesis-Rezervasyon-Yonetimi.sql** - Tesisler, rezervasyonlar
13. **13_Operasyonel-Hizmetler.sql** - Kargo, kayıp eşya, etkinlikler
14. **14_Anket-Ve-Toplanti.sql** - Anketler, toplantılar, oylamalar
15. **15_Sistem-LOG-Ve-Entegrasyon.sql** - Denetim logları, kimlik doğrulama logları

### 3. Varsayılan Veriler

Kurulum tamamlandıktan sonra aşağıdaki varsayılan veriler otomatik olarak oluşturulur:
- Türkiye coğrafi bilgileri (iller, ilçeler)
- Varsayılan kullanıcı rolleri (Sakin, Yönetici, Güvenlik, Personel)
- Sistem ayarları ve parametreler

### 4. Test Verileri (Opsiyonel)

Geliştirme ortamında test verileri eklemek için:
```sql
-- Test verilerini eklemek için özel betik çalıştırılabilir
-- Test-Verileri.sql (varsa)
```

### 5. Veritabanı Bağlantı Ayarları

Uygulama `appsettings.json` dosyasında aşağıdaki bağlantı dizesini kullanır:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=SiteYonetimSistemi;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

### 6. Güvenlik Notları

- Üretim ortamında `TrustServerCertificate=True` ayarını kaldırın
- Güçlü bir sa veritabanı şifresi kullanın
- Bağlantı dizesini ortam değişkenlerinde veya Azure Key Vault'ta saklayın
- Düzenli yedekleme yapın

### 7. Migrasyon Notu

.NET EF Core migrasyonları aktif değildir. Tüm şema değişiklikleri SQL betikleri üzerinden yönetilir. Bu yaklaşım:
- Veritabanı versiyonlamasını kolaylaştırır
- DBA review sürecini destekler
- Üretim ortamında daha güvenlidir

---

**Not:** Sorunlar veya hatalar için sistem yöneticinize başvurun.
