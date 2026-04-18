CREATE TABLE KargoTeslimatlari (
    Id                      INT             PRIMARY KEY IDENTITY,
    BirimId                 INT             NOT NULL REFERENCES Birimler(Id),
    KargoSirketi            NVARCHAR(100),
    TakipNumarasi           NVARCHAR(100),
    AliciAd                 NVARCHAR(200),
    AlanPersonelId          INT             NOT NULL REFERENCES Kullanicilar(Id),
    AlinmaTarihi            DATETIME        DEFAULT GETDATE(),
    DepolamaKonumu          NVARCHAR(100),
    BildirimGonderildiMi    BIT             DEFAULT 0,
    SakineTeslimTarihi      DATETIME,
    Durum                   NVARCHAR(20)    DEFAULT 'alindi'   -- alindi | teslim_edildi | iade_edildi
);

CREATE TABLE AnahtarLoglari (
    Id                      INT             PRIMARY KEY IDENTITY,
    BirimId                 INT             NOT NULL REFERENCES Birimler(Id),
    AnahtarTipi             NVARCHAR(30),   -- Daire | Blok | PostaKutusu
    TeslimEden              NVARCHAR(200),
    TeslimAlanPersonelId    INT             NOT NULL REFERENCES Kullanicilar(Id),
    AlinmaZamani            DATETIME        NOT NULL,
    IadeZamani              DATETIME,
    Amac                    NVARCHAR(MAX)
);

CREATE TABLE KayipBuluntular (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    EsyaAdi                 NVARCHAR(200)   NOT NULL,
    Aciklama                NVARCHAR(MAX),
    BulunmaTarihi           DATETIME        NOT NULL,
    BulunmaKonumu           NVARCHAR(200),
    TalepEdenKullaniciId    INT             REFERENCES Kullanicilar(Id),
    TalepTarihi             DATETIME,
    FotoUrl                 NVARCHAR(MAX),
    Durum                   NVARCHAR(20)    DEFAULT 'beklemede'   -- beklemede | sahiplenildi | imha
);

CREATE TABLE Olaylar (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    BildirenKullaniciId     INT             NOT NULL REFERENCES Kullanicilar(Id),
    OlayTipi                NVARCHAR(50),   -- Guvenlik | Hasar | Sikâyet | Kaza
    GerceklesmeZamani       DATETIME        NOT NULL,
    Aciklama                NVARCHAR(MAX),
    PolisBildirildiMi       BIT             DEFAULT 0,
    Durum                   NVARCHAR(30)    DEFAULT 'acik'
);

CREATE TABLE HizmetSaglayicilari (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    SaglayiciAdi            NVARCHAR(200)   NOT NULL,
    Kategori                NVARCHAR(50),   -- Temizlik | Taksi | Yemek | Nakliye
    IletisimTelefonu        NVARCHAR(50),
    WebSitesi               NVARCHAR(255),
    SakinlerIcinIndirimKodu NVARCHAR(50)
);

CREATE TABLE YardimMasasiMakaleleri (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             REFERENCES Siteler(Id),
    Kategori            NVARCHAR(100),
    Baslik              NVARCHAR(255)   NOT NULL,
    IcerikHtml          NVARCHAR(MAX),
    GoruntulenmeSayisi  INT             DEFAULT 0,
    OlusturulmaTarihi   DATETIME        DEFAULT GETDATE()
);

CREATE TABLE SSS (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    Soru                NVARCHAR(MAX)   NOT NULL,
    Cevap               NVARCHAR(MAX)   NOT NULL,
    SiraNo              INT             DEFAULT 0
);

CREATE TABLE SosyalEtkinlikler (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    EtkinlikAdi         NVARCHAR(100)   NOT NULL,
    EtkinlikTarihi      DATETIME        NOT NULL,
    Konum               NVARCHAR(200),
    Aciklama            NVARCHAR(MAX),
    Kapasite            INT,
    UcretliMi           BIT             DEFAULT 0,
    Ucret               DECIMAL(8,2)    DEFAULT 0
);

CREATE TABLE EtkinlikKatilimcilari (
    EtkinlikId          INT             NOT NULL REFERENCES SosyalEtkinlikler(Id),
    SakinId             INT             NOT NULL REFERENCES Sakinler(Id),
    KayitTarihi         DATETIME        DEFAULT GETDATE(),
    PRIMARY KEY (EtkinlikId, SakinId)
);


-- ============================================================
-- ░░░  BÖLÜM 14 : BELGELER & DOKÜMAN YÖNETİMİ  ░░░
-- İçerik: BelgeKasasi · BelgeSablonlari · EpostaSablonlari
-- ============================================================

CREATE TABLE BelgeKasasi (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    Baslik                  NVARCHAR(250)   NOT NULL,
    BelgeTipi               NVARCHAR(80),   -- Sozlesme | Tutanak | Yonetmelik | Diger
    IlgiliTablo             NVARCHAR(100),
    IlgiliId                INT,
    DosyaUrl                NVARCHAR(MAX)   NOT NULL,
    DosyaBoyutuByte         BIGINT,
    MimeType                NVARCHAR(80),
    YukleyenKullaniciId     INT             NOT NULL REFERENCES Kullanicilar(Id),
    YuklenmeTarihi          DATETIME        DEFAULT GETDATE(),
    SonGecerlilikTarihi     DATE,
    YayinlayanKurum         NVARCHAR(200)
);

CREATE TABLE BelgeSablonlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    SablonAdi           NVARCHAR(100)   NOT NULL,
    SablonTipi          NVARCHAR(50),
    SablonDosyaUrl      NVARCHAR(MAX),
    Degiskenler         NVARCHAR(MAX)   -- JSON: [{key, aciklama}]
);

CREATE TABLE EpostaSablonlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    SablonAdi           NVARCHAR(100)   NOT NULL,
    Konu                NVARCHAR(255),
    GovdeHtml           NVARCHAR(MAX),
    Degiskenler         NVARCHAR(MAX)   -- JSON: [{key, aciklama}]
);