CREATE TABLE SistemAyarlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             REFERENCES Siteler(Id),
    AyarAnahtari        NVARCHAR(150)   NOT NULL UNIQUE,
    AyarDegeri          NVARCHAR(MAX),
    AyarTipi            NVARCHAR(30)    DEFAULT 'string',   -- string | integer | boolean | json
    Aciklama            NVARCHAR(MAX),
    HerkeseAcikMi       BIT             DEFAULT 0
);

CREATE TABLE DenetimLoglari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             REFERENCES Siteler(Id),
    KullaniciId         INT             REFERENCES Kullanicilar(Id),
    Eylem               NVARCHAR(20)    NOT NULL,   -- Olustur | Guncelle | Sil | Goruntule
    VarlikAd            NVARCHAR(100),
    VarlikId            NVARCHAR(100),
    EskiDegerler        NVARCHAR(MAX),  -- JSON
    YeniDegerler        NVARCHAR(MAX),  -- JSON
    DegisenAlanlar      NVARCHAR(MAX),  -- JSON
    IpAdresi            NVARCHAR(45),
    ZamanDamgasi        DATETIME        DEFAULT GETDATE()
);

CREATE INDEX IX_DenetimLoglari_Zaman    ON DenetimLoglari(ZamanDamgasi);

CREATE TABLE ApiAnahtarlari (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    AnahtarAdi              NVARCHAR(100)   NOT NULL,
    HashlenmisAnahtar       NVARCHAR(MAX)   NOT NULL,
    Yetkiler                NVARCHAR(MAX),  -- JSON
    SonKullanmaTarihi       DATETIME,
    OlusturanKullaniciId    INT             REFERENCES Kullanicilar(Id),
    AktifMi                 BIT             DEFAULT 1
);

CREATE TABLE ApiEntegrasyonlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    ServisAdi           NVARCHAR(100)   NOT NULL,
    BaseUrl             NVARCHAR(MAX),
    ApiKeySifreli       NVARCHAR(MAX),
    Yapilandirma        NVARCHAR(MAX),  -- JSON
    AktifMi             BIT             DEFAULT 1,
    SonSyncZamani       DATETIME
);

CREATE TABLE EntegrasyonLoglari (
    Id                  INT             PRIMARY KEY IDENTITY,
    ApiAnahtarId        INT             REFERENCES ApiAnahtarlari(Id),
    EntegrasyonAd       NVARCHAR(50),
    IstekPayload        NVARCHAR(MAX),
    CevapPayload        NVARCHAR(MAX),
    StatusCode          INT,
    IslemZamani         DATETIME        DEFAULT GETDATE()
);

CREATE TABLE RaporTanimlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    RaporAdi            NVARCHAR(200)   NOT NULL,
    SorguTanimi         NVARCHAR(MAX),  -- SQL veya JSON filtre
    ZamanlamaCron       NVARCHAR(50),
    CiktiFormati        NVARCHAR(20)    DEFAULT 'PDF'   -- PDF | Excel | CSV
);

CREATE TABLE IhracatIthalatLoglari (
    Id                  INT             PRIMARY KEY IDENTITY,
    KullaniciId         INT             NOT NULL REFERENCES Kullanicilar(Id),
    IslemTipi           NVARCHAR(20)    NOT NULL,   -- Ihracat | Ithalat
    DosyaAdi            NVARCHAR(255),
    Durum               NVARCHAR(20)    DEFAULT 'tamamlandi',
    IslemZamani         DATETIME        DEFAULT GETDATE(),
    HataDetayi          NVARCHAR(MAX)
);

CREATE TABLE YedeklemeLoglari (
    Id                      INT             PRIMARY KEY IDENTITY,
    YedekAdi                NVARCHAR(255)   NOT NULL,
    YedekBoyutuByte         BIGINT,
    BaslangicZamani         DATETIME        NOT NULL,
    BitisZamani             DATETIME,
    Durum                   NVARCHAR(20)    DEFAULT 'tamamlandi',
    DepolamaSaglayici       NVARCHAR(30)    -- Azure | AWS | Yerel
);

CREATE TABLE SistemSaglikLoglari (
    Id                      INT             PRIMARY KEY IDENTITY,
    ServisAdi               NVARCHAR(100)   NOT NULL,   -- SmsGateway | PaymentIntegrator | Email
    SurekliCalismaOrani     DECIMAL(5,2),
    SonBasarisizlikSebebi   NVARCHAR(MAX),
    KontrolZamani           DATETIME        DEFAULT GETDATE(),
    DurumKodu               NVARCHAR(10)    DEFAULT 'OK'   -- OK | WARN | CRITICAL
);