CREATE TABLE Siteler (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteAdi             NVARCHAR(200)   NOT NULL,
    TuzelAd             NVARCHAR(300),
    VergiNumarasi       NVARCHAR(20),
    MahalleId           INT             REFERENCES Mahalleler(Id),
    AdresSatiri         NVARCHAR(MAX),
    KoordinatEnlem      DECIMAL(10,7),
    KoordinatBoylam     DECIMAL(10,7),
    ToplamBirimSayisi   INT             DEFAULT 0,
    KurulusTarihi       DATE,
    YonetimTipi         NVARCHAR(50),   -- SiteYonetimi | KatMalikleri
    LogoUrl             NVARCHAR(MAX),
    InsaatYili          INT,
    ToplamArsaAlani     DECIMAL(18,2)
);

CREATE TABLE Etaplar (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    EtapAdi             NVARCHAR(100)   NOT NULL,
    EtapNo              SMALLINT        NOT NULL,
    TeslimTarihi        DATE,
    ToplamBlokSayisi    INT             DEFAULT 0,
    Notlar              NVARCHAR(MAX)
);

CREATE TABLE Bloklar (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    EtapId              INT             REFERENCES Etaplar(Id),
    BlokKodu            NVARCHAR(50)    NOT NULL,   -- A Blok, B Blok…
    BlokAdi             NVARCHAR(50),
    KatSayisi           INT,
    ZeminAltKat         SMALLINT        DEFAULT 0,
    AsansorSayisi       INT             DEFAULT 0,
    InsaatYili          SMALLINT,
    OtoparkiVar         BIT             DEFAULT 0,
    Notlar              NVARCHAR(MAX)
);

CREATE TABLE BirimTipleri (
    Id                  INT             PRIMARY KEY IDENTITY,
    Kod                 NVARCHAR(30)    NOT NULL UNIQUE,
    Etiket              NVARCHAR(80)    NOT NULL    -- Daire | Ofis | Dükkan
);

CREATE TABLE Birimler (
    Id                  INT             PRIMARY KEY IDENTITY,
    BlokId              INT             NOT NULL REFERENCES Bloklar(Id),
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    BirimTipiId         INT             NOT NULL REFERENCES BirimTipleri(Id),
    BirimNo             NVARCHAR(20)    NOT NULL,
    Kat                 SMALLINT,
    BrutAlanM2          DECIMAL(8,2),
    NetAlanM2           DECIMAL(8,2),
    OdaSayisi           NVARCHAR(20),
    ArsaPayiOrani       DECIMAL(10,6)   DEFAULT 0,
    ArsaPayi            DECIMAL(18,4),
    TapuNumarasi        NVARCHAR(50),
    KadastralParsel     NVARCHAR(50),
    MeskenDurumu        NVARCHAR(30),   -- Sahibi | Kiraci | Bos
    Yon                 NVARCHAR(10),   -- K | G | D | B
    Durum               NVARCHAR(30)    DEFAULT 'dolu',
    Notlar              NVARCHAR(MAX)
);

CREATE INDEX IX_Birimler_BlokId         ON Birimler(BlokId);
CREATE INDEX IX_Birimler_SiteId         ON Birimler(SiteId);

CREATE TABLE OrtakAlanlar (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    BlokId              INT             REFERENCES Bloklar(Id),
    EtapId              INT             REFERENCES Etaplar(Id),
    AlanAdi             NVARCHAR(150)   NOT NULL,
    AlanTipi            NVARCHAR(60)    NOT NULL,   -- Havuz | Spor Salonu | Jeneratör Odası
    AlanM2              DECIMAL(8,2),
    Kat                 SMALLINT,
    Kapasite            INT,
    BakimAraligiGun     INT,
    TeknikOzellikler    NVARCHAR(MAX)
);

CREATE TABLE OtoparkAlanlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    BlokId              INT             REFERENCES Bloklar(Id),
    ParkNo              NVARCHAR(20)    NOT NULL,
    Kat                 SMALLINT,
    ParkTipi            NVARCHAR(30)    DEFAULT 'acik',   -- acik | kapali | mekanik
    ElektrikliSarjVar   BIT             DEFAULT 0,
    AtanmisBirimId      INT             REFERENCES Birimler(Id)
);

CREATE TABLE Depolar (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    BlokId              INT             REFERENCES Bloklar(Id),
    DepoNo              NVARCHAR(20)    NOT NULL,
    Kat                 SMALLINT,
    AlanM2              DECIMAL(6,2),
    AtanmisBirimId      INT             REFERENCES Birimler(Id)
);

CREATE TABLE KatPlanlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    BlokId              INT             NOT NULL REFERENCES Bloklar(Id),
    KatNumarasi         INT,
    ResimUrl            NVARCHAR(MAX)
);