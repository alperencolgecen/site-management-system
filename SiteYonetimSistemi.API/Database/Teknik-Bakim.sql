CREATE TABLE Demirbaslar (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    OrtakAlanId             INT             REFERENCES OrtakAlanlar(Id),
    DemirbasAdi             NVARCHAR(200)   NOT NULL,
    Kategori                NVARCHAR(50),
    SeriNumarasi            NVARCHAR(100),
    Marka                   NVARCHAR(100),
    Model                   NVARCHAR(100),
    SatinAlmaTarihi         DATE,
    SatinAlmaFiyati         DECIMAL(18,2),
    GarantiBitisTarihi      DATE,
    MevcutKonum             NVARCHAR(200),
    AmortismanOrani         DECIMAL(5,2),
    DefterDegeri            DECIMAL(18,2)
);

CREATE TABLE BakimKategorileri (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    KategoriAdi         NVARCHAR(100)   NOT NULL,
    UstId               INT             REFERENCES BakimKategorileri(Id)
);

CREATE TABLE BakimTalepleri (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    BirimId                 INT             REFERENCES Birimler(Id),
    OrtakAlanId             INT             REFERENCES OrtakAlanlar(Id),
    KategoriId              INT             NOT NULL REFERENCES BakimKategorileri(Id),
    BildirenSakinId         INT             REFERENCES Sakinler(Id),
    BildirenPersonelId      INT             REFERENCES Kullanicilar(Id),
    TalepNo                 NVARCHAR(30)    NOT NULL UNIQUE,
    Baslik                  NVARCHAR(200)   NOT NULL,
    Aciklama                NVARCHAR(MAX),
    FotoUrl                 NVARCHAR(MAX),  -- JSON array of URLs
    Oncelik                 NVARCHAR(20)    DEFAULT 'orta',   -- dusuk | orta | yuksek | kritik
    Durum                   NVARCHAR(30)    DEFAULT 'acik',   -- acik | devam | beklemede | kapali
    AtananPersonelId        INT             REFERENCES Kullanicilar(Id),
    TedarikciId             INT             REFERENCES Tedarikciler(Id),
    AcilmaZamani            DATETIME        DEFAULT GETDATE(),
    CozumZamani             DATETIME,
    KapanmaZamani           DATETIME,
    CozumNotlari            NVARCHAR(MAX),
    Maliyet                 DECIMAL(10,2)
);

CREATE INDEX IX_BakimTalepleri_Durum    ON BakimTalepleri(Durum);

CREATE TABLE TalepYorumlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    TalepId             INT             NOT NULL REFERENCES BakimTalepleri(Id),
    KullaniciId         INT             NOT NULL REFERENCES Kullanicilar(Id),
    Yorum               NVARCHAR(MAX)   NOT NULL,
    EkDosyaUrl          NVARCHAR(MAX),
    DahiliMi            BIT             DEFAULT 0,
    YorumZamani         DATETIME        DEFAULT GETDATE()
);

CREATE TABLE IsEmirleri (
    Id                      INT             PRIMARY KEY IDENTITY,
    TalepId                 INT             REFERENCES BakimTalepleri(Id),
    AtananPersonelId        INT             REFERENCES Kullanicilar(Id),
    TedarikciId             INT             REFERENCES Tedarikciler(Id),
    Baslik                  NVARCHAR(200)   NOT NULL,
    PlanlananBaslangic      DATETIME,
    PlanlananBitis          DATETIME,
    GerceklesenBitis        DATETIME,
    TahminiMaliyet          DECIMAL(18,2),
    GerceklesenMaliyet      DECIMAL(18,2),
    Durum                   NVARCHAR(30)    DEFAULT 'acik',
    UstIsEmriId             INT             REFERENCES IsEmirleri(Id)
);

CREATE TABLE IsEmriParcalari (
    Id                  INT             PRIMARY KEY IDENTITY,
    IsEmriId            INT             NOT NULL REFERENCES IsEmirleri(Id),
    ParcaAdi            NVARCHAR(200)   NOT NULL,
    Miktar              DECIMAL(18,2)   NOT NULL,
    BirimFiyat          DECIMAL(18,2)
);

CREATE TABLE BakimPlanlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    OrtakAlanId         INT             REFERENCES OrtakAlanlar(Id),
    DemirbasId          INT             REFERENCES Demirbaslar(Id),
    PlanAdi             NVARCHAR(150)   NOT NULL,
    EkipmanTipi         NVARCHAR(80),
    FrekansTipi         NVARCHAR(30)    NOT NULL,   -- gunluk | haftalik | aylik | yillik
    FrekansAraligi      SMALLINT        DEFAULT 1,
    SonYapilmaTarihi    DATE,
    BirSonrakiTarih     DATE,
    AtananTedarikci     INT             REFERENCES Tedarikciler(Id),
    TahminiMaliyet      DECIMAL(10,2),
    KontrolListesi      NVARCHAR(MAX),  -- JSON checklist
    AktifMi             BIT             DEFAULT 1
);

CREATE TABLE BakimLoglari (
    Id                      INT             PRIMARY KEY IDENTITY,
    PlanId                  INT             NOT NULL REFERENCES BakimPlanlari(Id),
    YapanKullaniciId        INT             REFERENCES Kullanicilar(Id),
    TedarikciId             INT             REFERENCES Tedarikciler(Id),
    YapilmaTarihi           DATE            NOT NULL,
    SureDakika              INT,
    GerceklesenMaliyet      DECIMAL(10,2),
    Sonuc                   NVARCHAR(30)    DEFAULT 'tamamlandi',   -- tamamlandi | basarisiz | kismi
    Notlar                  NVARCHAR(MAX),
    EkDosyaUrl              NVARCHAR(MAX)
);

CREATE TABLE YedekParcaKategorileri (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    KategoriAdi         NVARCHAR(100)   NOT NULL,
    UstId               INT             REFERENCES YedekParcaKategorileri(Id)
);

CREATE TABLE YedekParcalar (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    KategoriId          INT             REFERENCES YedekParcaKategorileri(Id),
    ParcaAdi            NVARCHAR(150)   NOT NULL,
    SKU                 NVARCHAR(50),
    OlcuBirimi          NVARCHAR(20)    DEFAULT 'adet',
    EldekiMiktar        DECIMAL(10,2)   DEFAULT 0,
    MinimumStok         DECIMAL(10,2)   DEFAULT 0,
    BirimFiyat          DECIMAL(10,2),
    Konum               NVARCHAR(100),
    TedarikciId         INT             REFERENCES Tedarikciler(Id)
);

CREATE TABLE YedekParcaIslemleri (
    Id                      INT             PRIMARY KEY IDENTITY,
    ParcaId                 INT             NOT NULL REFERENCES YedekParcalar(Id),
    TalepId                 INT             REFERENCES BakimTalepleri(Id),
    IslemTipi               NVARCHAR(20)    NOT NULL,   -- Giris | Cikis | Duzeltme
    Miktar                  DECIMAL(10,2)   NOT NULL,
    BirimFiyat              DECIMAL(10,2),
    IslemTarihi             DATE            NOT NULL,
    YapanKullaniciId        INT             REFERENCES Kullanicilar(Id),
    Notlar                  NVARCHAR(MAX)
);

CREATE TABLE SarfMalzemeler (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    MalzemeAdi          NVARCHAR(200)   NOT NULL,
    Birim               NVARCHAR(20),   -- Adet | Litre | Kg | Metre
    MevcutStok          DECIMAL(18,2)   DEFAULT 0,
    MinimumStok         DECIMAL(18,2)   DEFAULT 0,
    BirimFiyat          DECIMAL(18,2),
    DepolamaKonumu      NVARCHAR(200),
    TedarikciId         INT             REFERENCES Tedarikciler(Id)
);

CREATE TABLE SarfMalzemeIslemleri (
    Id                      INT             PRIMARY KEY IDENTITY,
    MalzemeId               INT             NOT NULL REFERENCES SarfMalzemeler(Id),
    IslemTipi               NVARCHAR(20)    NOT NULL,   -- Giris | Cikis | Duzeltme
    Miktar                  DECIMAL(18,2)   NOT NULL,
    BirimFiyat              DECIMAL(18,2),
    ReferansIsEmriId        INT             REFERENCES IsEmirleri(Id),
    YapanKullaniciId        INT             REFERENCES Kullanicilar(Id),
    IslemTarihi             DATETIME        DEFAULT GETDATE()
);

CREATE TABLE SLATanimlari (
    Id                          INT             PRIMARY KEY IDENTITY,
    Kategori                    NVARCHAR(50)    NOT NULL,   -- Ariza | Temizlik | Guvenlik
    Oncelik                     INT             NOT NULL,   -- 1:Kritik 2:Yuksek 3:Normal
    HedefYanitSuresiDakika      INT             NOT NULL,
    HedefCozumSuresiDakika      INT             NOT NULL,
    AktifMi                     BIT             DEFAULT 1
);

CREATE TABLE CihazBakimLoglari (
    Id                  INT             PRIMARY KEY IDENTITY,
    DemirbasId          INT             NOT NULL REFERENCES Demirbaslar(Id),
    BakimTipi           NVARCHAR(50),   -- Kalibrasyon | Tamir | YazilimGuncelleme
    YapilmaZamani       DATETIME        NOT NULL,
    TeknisyenAd         NVARCHAR(200),
    Notlar              NVARCHAR(MAX)
);