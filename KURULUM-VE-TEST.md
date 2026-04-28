# Kurulum ve Test Rehberi

Bu dosya, projeyi sifirdan kurup sadece admin panele giris yapabilecek seviyeye gelmen icin yazildi.

Burada amac su:

1. SQL Server Express'e baglanmak
2. Veritabanini hazirlamak
3. Projeyi veritabanina baglamak
4. Backend'i acmak
5. Admin paneli acmak
6. `admin@siteyonetim.com / Admin123!` ile giris yapmak

## 1. Bu projede ne var

Bu projede 3 sey var:

1. Veritabani scriptleri
2. Backend
3. Admin panel

Klasorler:

- `Database` = SQL dosyalari burada
- proje koku = backend burada
- `admin-panel` = on yuz burada

## 2. Sana lazim olanlar

Bilgisayarinda sunlar kurulu olmali:

- `SQL Server Express`
- `SQL Server Management Studio (SSMS)` veya `Azure Data Studio`
- `.NET 8 SDK`
- `Node.js`

Kontrol etmek istersen:

```powershell
dotnet --version
node --version
npm --version
```

## 3. En basit mantik

Senin kafanda su olsun:

- Veritabani SQL Server'in icinde durur
- Proje klasorundeki `Database` klasoru sadece SQL dosyalarini saklar
- Bu SQL dosyalarini SSMS tarafinda calistirirsin
- Sonra proje gidip o veritabanina baglanir

Yani veritabani "projenin icinde calismaz".
Veritabani SQL Server tarafinda calisir.

## 4. Onemli not

Eger gercek kayitlara dokunmak istemiyorsan test veritabani kullan.

Benim onerim:

- veritabani adi olarak `SiteYonetimSistemiDB_Test` kullan

Bu daha guvenli olur.

## 5. SQL Server Express'i actiktan sonra ne yapacaksin

Asagidaki adimlari sirayla yap.

### Adim 1 - SSMS'i ac

`SQL Server Management Studio` programini ac.

### Adim 2 - Server'a baglan

Baglanti ekraninda genelde sunlar olur:

- Server type: `Database Engine`
- Server name: `.\SQLEXPRESS`
- Authentication: `Windows Authentication`

Sonra `Connect` tusuna bas.

Eger `.\SQLEXPRESS` olmazsa sunlari da deneyebilirsin:

- `localhost\SQLEXPRESS`
- `MasaustuBilgisayarAdi\SQLEXPRESS`

Ama ilk denenecek deger genelde:

```text
.\SQLEXPRESS
```

## 6. Veritabanini olustur

Baglandiysan sol tarafta `Object Explorer` acilir.

Simdi:

1. `Databases` ustune sag tikla
2. `New Database...` sec
3. Veritabani adina bunu yaz:

```text
SiteYonetimSistemiDB_Test
```

4. `OK` de

Bu kadar. Artik bos bir veritabani olustu.

## 7. SQL dosyalarini calistir

Simdi proje icindeki SQL dosyalarini bu veritabanina yukleyeceksin.

SQL dosyalari burada:

```text
C:\Users\Marwan\OneDrive\Desktop\Site-Management-System-Admin-Panel\Database
```

### Calistirma mantigi

Her `.sql` dosyasini SSMS icinde acacaksin ve `Execute` diyeceksin.

### Once su dosyayi ac

Ilk dosya:

```text
Database/VT-Olusturma-Kullanma.sql
```

Bu dosyayi ac.

Sonra ust tarafta veritabaninin `SiteYonetimSistemiDB_Test` olduguna bak.

Sonra `Execute` tusuna bas.

### Sonra bu dosyalari sirayla calistir

Asagidaki sirayi bozma:

1. `Database/Cografya-Bilgileri.sql`
2. `Database/Site-Yapisi.sql`
3. `Database/Kullanici-Yetki.sql`
4. `Database/Kullanici-Politikalari.sql`
5. `Database/Kiraci-Yonetimi.sql`
6. `Database/Muhasebe-Yonetimi.sql`
7. `Database/Guvenlik-Erisim-Kontrolu.sql`
8. `Database/Teknik-Bakim.sql`
9. `Database/Enerji-Yonetimi.sql`
10. `Database/Akilli-Bina.sql`
11. `Database/Iletisim-Ve-Duyurular.sql`
12. `Database/Tesis-Rezervasyon-Yonetimi.sql`
13. `Database/Operasyonel-Hizmetler.sql`
14. `Database/Anket-Ve-Toplanti.sql`
15. `Database/Sistem-LOG-Ve-Entegrasyon.sql`

Her dosyada yapacagin sey ayni:

1. Dosyayi ac
2. Ustte secili veritabani dogru mu bak
3. `Execute` bas
4. Hata yoksa diger dosyaya gec

## 8. `appsettings.json` ayari

Simdi proje backend'ine hangi veritabanina baglanacagini soylemen lazim.

Ac:

```text
appsettings.json
```

Asagidaki satiri bul:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=SiteYonetimSistemiDB;Trusted_Connection=True;MultipleActiveResultSets=true"
}
```

Bunu su sekilde degistir:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=.\\SQLEXPRESS;Database=SiteYonetimSistemiDB_Test;Trusted_Connection=True;TrustServerCertificate=True;MultipleActiveResultSets=true"
}
```

Kaydet.

## 9. Backend'i calistir

Yeni bir terminal ac.

Su klasore git:

```powershell
cd C:\Users\Marwan\OneDrive\Desktop\Site-Management-System-Admin-Panel
```

Sonra bunu calistir:

```powershell
dotnet run
```

Dogruysa backend acilir.

Basarili oldugunda genelde buna benzer bir sey gorursun:

```text
Now listening on: http://localhost:5130
```

Sonra tarayicida bunu ac:

```text
http://localhost:5130/swagger
```

Swagger aciliyorsa backend tamamdir.

## 10. Admin paneli calistir

Ayri bir terminal ac.

Su klasore git:

```powershell
cd C:\Users\Marwan\OneDrive\Desktop\Site-Management-System-Admin-Panel\admin-panel
```

Ilk kez yapiyorsan:

```powershell
npm install
```

Sonra:

```powershell
npm run dev
```

Tarayicida bunu ac:

```text
http://localhost:3000
```

## 11. Admin panele giris

Bu projede varsayilan admin kullanicisi su:

- E-posta: `admin@siteyonetim.com`
- Sifre: `Admin123!`

Bu kullanici backend ilk acildiginda seed ile olusturulur.

Yani:

- veritabani dogru olacak
- backend acilacak
- sonra bu hesapla giris yapabileceksin

## 12. Eger giris yine olmazsa

Asagidaki sirayla kontrol et:

1. `http://localhost:5130/swagger` aciliyor mu?
2. `dotnet run` terminali kapanmadan acik kaliyor mu?
3. `appsettings.json` icinde `.\SQLEXPRESS` yaziyor mu?
4. Veritabani adi `SiteYonetimSistemiDB_Test` mi?
5. SQL dosyalari gercekten calisti mi?

Eger `Swagger` acilmiyorsa admin panel zaten giris yapamaz.

## 13. En kisa ozet

Kisa haliyle yapacagin is:

1. SSMS ac
2. `.\SQLEXPRESS` ile baglan
3. `SiteYonetimSistemiDB_Test` adinda DB olustur
4. `Database` klasorundeki SQL dosyalarini sirayla calistir
5. `appsettings.json` icinde connection string'i `.\SQLEXPRESS` yap
6. proje kokunde `dotnet run`
7. `admin-panel` icinde `npm run dev`
8. `http://localhost:3000` ac
9. `admin@siteyonetim.com / Admin123!` ile giris yap

## 14. Sadece on izleme yapacaksan

Eger sadece giris yapip ekranlari gormek istiyorsan:

- veritabaniyi test amacli kullan
- sadece liste ekranlarina bak
- hemen silme islemi yapma
- ekleyecegin kayit varsa adina `TEST` yaz

Ornek:

- `TEST Site`
- `TEST Blok`
- `TEST Daire`

## 15. Takildigin an neye bakacaksin

Genelde hata 3 yerden cikar:

1. SQL Server'a baglanamamak
2. SQL dosyalarini eksik calistirmak
3. `appsettings.json` baglantisini yanlis yazmak

Bu ucunden biri varsa login calismaz.

## 16. Benden yardim alma sekli

Takildiginda bana su 3 seyden birini at:

1. `appsettings.json` icindeki `DefaultConnection` satiri
2. `dotnet run` terminal hatasi
3. SSMS'te aldigin hata

Bana bunlardan birini atarsan, bir sonraki adimi direkt soylerim.
