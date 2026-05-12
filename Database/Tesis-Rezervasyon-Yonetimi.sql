CREATE TABLE Tesisler (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    TesisAdi                NVARCHAR(150)   NOT NULL,
    TesisTipi               NVARCHAR(50),   -- Havuz | Spor Salonu | Toplanti Odasi
    Kapasite                INT,
    AlanM2                  DECIMAL(8,2),
    GunlukAcilisSaati       TIME,
    GunlukKapanisSaati      TIME,
    GunlukUcret             DECIMAL(8,2)    DEFAULT 0,
    RezervasyonGerekliMi    BIT             DEFAULT 1,
    MinimumYas              SMALLINT,
    Kurallar                NVARCHAR(MAX),
    AktifMi                 BIT             DEFAULT 1
);

CREATE TABLE Rezervasyonlar (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    TesisId                 INT             NOT NULL REFERENCES Tesisler(Id),
    SakinId                 INT             NOT NULL REFERENCES Sakinler(Id),
    BirimId                 INT             REFERENCES Birimler(Id),
    RezervasyonTarihi       DATE            NOT NULL,
    BaslangicSaati          TIME            NOT NULL,
    BitisSaati              TIME            NOT NULL,
    MisafirSayisi           SMALLINT        DEFAULT 1,
    Durum                   NVARCHAR(20)    DEFAULT 'onaylandi',   -- onaylandi | iptal | bekleme
    UcretAlindi             DECIMAL(8,2)    DEFAULT 0,
    OdemeId                 INT             REFERENCES Odemeler(Id),
    IptalTarihi             DATETIME,
    IptalSebebi             NVARCHAR(MAX),
    Notlar                  NVARCHAR(MAX)
);

CREATE TABLE UyelikPaketleri (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    PaketAdi            NVARCHAR(100)   NOT NULL,
    SureAy              SMALLINT        NOT NULL,
    Fiyat               DECIMAL(10,2)   NOT NULL,
    Tesisler            NVARCHAR(MAX),  -- JSON: erişim izni olan tesis ID listesi
    ZiyaretciSayisi     SMALLINT        DEFAULT 0,
    AktifMi             BIT             DEFAULT 1
);

CREATE TABLE TesisUyelikleri (
    Id                  INT             PRIMARY KEY IDENTITY,
    SakinId             INT             NOT NULL REFERENCES Sakinler(Id),
    PaketId             INT             NOT NULL REFERENCES UyelikPaketleri(Id),
    BaslangicTarihi     DATE            NOT NULL,
    BitisTarihi         DATE            NOT NULL,
    OdemeId             INT             REFERENCES Odemeler(Id),
    AktifMi             BIT             DEFAULT 1
);

CREATE TABLE EkipmanKatalog (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    TesisId                 INT             REFERENCES Tesisler(Id),
    EkipmanAdi              NVARCHAR(150)   NOT NULL,
    GunlukKiralamaUcreti    DECIMAL(8,2)    DEFAULT 0,
    MevcutAdet              INT             DEFAULT 1,
    GerekliDepozito         DECIMAL(8,2)    DEFAULT 0,
    AktifMi                 BIT             DEFAULT 1
);

CREATE TABLE EkipmanKiralamalari (
    Id                      INT             PRIMARY KEY IDENTITY,
    EkipmanId               INT             NOT NULL REFERENCES EkipmanKatalog(Id),
    SakinId                 INT             NOT NULL REFERENCES Sakinler(Id),
    KiralamaBaslangic       DATE            NOT NULL,
    KiralamaBitis           DATE,
    GercekIadeTarihi        DATE,
    OdenenUcret             DECIMAL(8,2)    DEFAULT 0,
    OdenenDepozito          DECIMAL(8,2)    DEFAULT 0,
    IadeEdilenDepozito      DECIMAL(8,2),
    OdemeId                 INT             REFERENCES Odemeler(Id)
);