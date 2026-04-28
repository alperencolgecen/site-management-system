CREATE TABLE OylamaSistem (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    Baslik                  NVARCHAR(200)   NOT NULL,
    BaslangicTarihi         DATETIME,
    BitisTarihi             DATETIME,
    AnonimMi                BIT             DEFAULT 1,
    HedefKitle              NVARCHAR(30)    DEFAULT 'tumu',
    Durum                   NVARCHAR(20)    DEFAULT 'taslak',   -- taslak | aktif | kapali
    KatilimOrani            INT,
    OlusturanKullaniciId    INT             NOT NULL REFERENCES Kullanicilar(Id)
);

CREATE TABLE OylamaSecenekleri (
    Id                  INT             PRIMARY KEY IDENTITY,
    OylamamId           INT             NOT NULL REFERENCES OylamaSistem(Id),
    SecenekMetni        NVARCHAR(500)   NOT NULL,
    GosterimSira        INT             DEFAULT 0
);

CREATE TABLE OylAmalar (
    Id                  INT             PRIMARY KEY IDENTITY,
    OylamamId           INT             NOT NULL REFERENCES OylamaSistem(Id),
    SecenekId           INT             NOT NULL REFERENCES OylamaSecenekleri(Id),
    KullaniciId         INT             REFERENCES Kullanicilar(Id),
    BirimId             INT             NOT NULL REFERENCES Birimler(Id),
    OyZamani            DATETIME        DEFAULT GETDATE()
);

-- Detaylı anket sistemi
CREATE TABLE Anketler (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    Baslik                  NVARCHAR(200)   NOT NULL,
    Aciklama                NVARCHAR(MAX),
    OlusturanKullaniciId    INT             NOT NULL REFERENCES Kullanicilar(Id),
    BaslangicTarihi         DATE,
    BitisTarihi             DATE,
    AnonimMi                BIT             DEFAULT 1,
    HedefKitle              NVARCHAR(30)    DEFAULT 'tumu',
    Durum                   NVARCHAR(20)    DEFAULT 'taslak'
);

CREATE TABLE AnketSorulari (
    Id                  INT             PRIMARY KEY IDENTITY,
    AnketId             INT             NOT NULL REFERENCES Anketler(Id),
    SoruMetni           NVARCHAR(MAX)   NOT NULL,
    SoruTipi            NVARCHAR(30)    NOT NULL,   -- TekSecim | CokSecim | AcikUclu | Puan
    Secenekler          NVARCHAR(MAX),  -- JSON
    SiraNo              SMALLINT        DEFAULT 0,
    ZorunluMu           BIT             DEFAULT 1
);

CREATE TABLE AnketCevaplari (
    Id                  INT             PRIMARY KEY IDENTITY,
    AnketId             INT             NOT NULL REFERENCES Anketler(Id),
    SoruId              INT             NOT NULL REFERENCES AnketSorulari(Id),
    SakinId             INT             REFERENCES Sakinler(Id),
    BirimId             INT             REFERENCES Birimler(Id),
    CevapMetni          NVARCHAR(MAX),
    CevapSecenekleri    NVARCHAR(MAX),  -- JSON
    GonderilmeZamani    DATETIME        DEFAULT GETDATE()
);

CREATE TABLE AnketGeriBildirimleri (
    Id                  INT             PRIMARY KEY IDENTITY,
    AnketId             INT             NOT NULL REFERENCES Anketler(Id),
    KullaniciId         INT             NOT NULL REFERENCES Kullanicilar(Id),
    GeriBildirimNotu    NVARCHAR(MAX),
    DuyguSkoru          DECIMAL(3,2)    CHECK (DuyguSkoru BETWEEN 0 AND 1)  -- AI duygu analizi
);

CREATE TABLE GenelToplantilar (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    ToplantiTipi            NVARCHAR(20)    DEFAULT 'olagan',   -- olagan | olaganüstu
    ToplantiTarihi          DATETIME        NOT NULL,
    Konum                   NVARCHAR(200),
    Gundem                  NVARCHAR(MAX),  -- JSON
    ToplamBirim             INT,
    KatilanBirim            INT,
    NisapKarsilandiMi       BIT             DEFAULT 0,
    TutanakDosyaUrl         NVARCHAR(MAX),
    Durum                   NVARCHAR(20)    DEFAULT 'planlandi'
);

CREATE TABLE ToplantiKararlari (
    Id                      INT             PRIMARY KEY IDENTITY,
    ToplantiId              INT             NOT NULL REFERENCES GenelToplantilar(Id),
    KararNo                 NVARCHAR(30)    NOT NULL,
    Baslik                  NVARCHAR(200)   NOT NULL,
    Aciklama                NVARCHAR(MAX),
    OyVerenler              INT             DEFAULT 0,
    KarsiOyVerenler         INT             DEFAULT 0,
    CekimserOyVerenler      INT             DEFAULT 0,
    KabulEdildiMi           BIT
);

CREATE TABLE YonetimKuruluToplantilari (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    ToplantiTarihi          DATETIME        NOT NULL,
    Konum                   NVARCHAR(200),
    Gundem                  NVARCHAR(MAX),
    NisapKarsilandiMi       BIT             DEFAULT 1,
    TutanakUrl              NVARCHAR(MAX),
    Durum                   NVARCHAR(20)    DEFAULT 'planlandi'
);

CREATE TABLE YonetimKuruluKararlari (
    Id                      INT             PRIMARY KEY IDENTITY,
    ToplantiId              INT             NOT NULL REFERENCES YonetimKuruluToplantilari(Id),
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    KararNo                 NVARCHAR(30)    NOT NULL,
    Baslik                  NVARCHAR(200)   NOT NULL,
    Aciklama                NVARCHAR(MAX),
    Durum                   NVARCHAR(30)    DEFAULT 'beklemede',
    OyVerenler              SMALLINT        DEFAULT 0,
    KarsiOyVerenler         SMALLINT        DEFAULT 0,
    UygulamaTarihi          DATE,
    DosyaUrl                NVARCHAR(MAX)
);