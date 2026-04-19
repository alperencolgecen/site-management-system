CREATE TABLE Departmanlar (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    DepartmanAdi        NVARCHAR(100)   NOT NULL,
    YoneticiId          INT             REFERENCES Kullanicilar(Id)
);

CREATE TABLE Personeller (
    Id                  INT             PRIMARY KEY IDENTITY,
    KullaniciId         INT             NOT NULL REFERENCES Kullanicilar(Id),
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    DepartmanId         INT             REFERENCES Departmanlar(Id),
    PersonelNumarasi    NVARCHAR(30),
    Unvan               NVARCHAR(100),
    Departman           NVARCHAR(50),   -- Guvenlik | Temizlik | Teknik
    IstihdamTipi        NVARCHAR(30)    DEFAULT 'tam_zamanli',
    IseBaslamaTarihi    DATE            NOT NULL,
    AyrilmaTarihi       DATE,
    Maas                DECIMAL(12,2),
    MaasParaBirimi      CHAR(3)         DEFAULT 'TRY',
    TCKimlikNo          NVARCHAR(20),
    IBAN                NVARCHAR(34),
    Notlar              NVARCHAR(MAX)
);

CREATE TABLE Vardiyalar (
    Id                  INT             PRIMARY KEY IDENTITY,
    DepartmanId         INT             NOT NULL REFERENCES Departmanlar(Id),
    VardiyaTipi         NVARCHAR(30),
    VardiyaSaatleri     NVARCHAR(50),
    BaslangicSaati      TIME,
    BitisSaati          TIME
);

CREATE TABLE PersonelProgramlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    PersonelId          INT             NOT NULL REFERENCES Personeller(Id),
    ProgramTarihi       DATE            NOT NULL,
    VardiyaId           INT             REFERENCES Vardiyalar(Id),
    MesaiMi             BIT             DEFAULT 0
);

CREATE TABLE YoklamaKayitlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    PersonelId          INT             NOT NULL REFERENCES Personeller(Id),
    VardiyaId           INT             REFERENCES Vardiyalar(Id),
    KayitZamani         DATETIME        NOT NULL DEFAULT GETDATE(),
    YonTipi             NVARCHAR(10)    DEFAULT 'giris'   -- giris | cikis
);

CREATE TABLE IzinTalepleri (
    Id                      INT             PRIMARY KEY IDENTITY,
    PersonelId              INT             NOT NULL REFERENCES Personeller(Id),
    IzinTipi                NVARCHAR(50),   -- Yillik | Mazeret | Rapor
    BaslangicTarihi         DATE            NOT NULL,
    BitisTarihi             DATE            NOT NULL,
    Durum                   NVARCHAR(20)    DEFAULT 'beklemede',   -- beklemede | onaylandi | reddedildi
    OnaylayanKullaniciId    INT             REFERENCES Kullanicilar(Id),
    Notlar                  NVARCHAR(MAX)
);

CREATE TABLE GirisKapilari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    KapiAdi             NVARCHAR(100)   NOT NULL,
    KapiTipi            NVARCHAR(30)    DEFAULT 'arac',   -- arac | yaya
    KameraIp            NVARCHAR(45),
    AktifMi             BIT             DEFAULT 1
);

CREATE TABLE GirisKayitlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    KartId              INT             REFERENCES ErisimKartlari(Id),
    AracId              INT             REFERENCES Araclar(Id),
    KapiId              INT             REFERENCES GirisKapilari(Id),
    GirisNoktasi        NVARCHAR(100),
    Yon                 NVARCHAR(10),   -- Giris | Cikis
    FotoUrl             NVARCHAR(MAX),
    OlayZamani          DATETIME        DEFAULT GETDATE()
);

CREATE INDEX IX_GirisKayitlari_Zaman    ON GirisKayitlari(OlayZamani);

CREATE TABLE PlakaTanimaOlaylari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    KapiId              INT             NOT NULL REFERENCES GirisKapilari(Id),
    Plaka               NVARCHAR(20)    NOT NULL,
    AracId              INT             REFERENCES Araclar(Id),
    OlayTipi            NVARCHAR(20)    DEFAULT 'giris',
    GuvenSkoru          DECIMAL(5,2),
    ResimUrl            NVARCHAR(MAX),
    OlayZamani          DATETIME        DEFAULT GETDATE()
);

CREATE TABLE ZiyaretciKayitlari (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    KapiId                  INT             REFERENCES GirisKapilari(Id),
    EvSahibiBirimId         INT             REFERENCES Birimler(Id),
    EvSahibiSakinId         INT             REFERENCES Sakinler(Id),
    ZiyaretciAd             NVARCHAR(150)   NOT NULL,
    ZiyaretciTCKimlik       NVARCHAR(20),
    ZiyaretciTelefon        NVARCHAR(20),
    AracPlaka               NVARCHAR(20),
    ZiyaretAmaci            NVARCHAR(100),
    GirisZamani             DATETIME        DEFAULT GETDATE(),
    CikisZamani             DATETIME,
    GuvenlikPersonelId      INT             REFERENCES Kullanicilar(Id),
    Notlar                  NVARCHAR(MAX)
);

CREATE TABLE Misafirler (
    Id                  INT             PRIMARY KEY IDENTITY,
    SakinId             INT             NOT NULL REFERENCES Sakinler(Id),
    MisafirAd           NVARCHAR(200)   NOT NULL,
    MisafirTCKimlik     NVARCHAR(20),
    PlanlananGiris      DATETIME,
    GercekGiris         DATETIME,
    CikisZamani         DATETIME,
    AracPlaka           NVARCHAR(20)
);

CREATE TABLE ZiyaretciKaraListe (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    KimlikNo                NVARCHAR(50),
    Plaka                   NVARCHAR(20),
    TamAd                   NVARCHAR(200),
    Sebep                   NVARCHAR(MAX),
    EkleyenKullaniciId      INT             NOT NULL REFERENCES Kullanicilar(Id),
    GecerlilikTarihi        DATETIME
);

CREATE TABLE DevriyeRotalari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    RotAdi              NVARCHAR(100)   NOT NULL,
    KontrolNoktalari    NVARCHAR(MAX),  -- JSON array
    VardiyaTipi         NVARCHAR(20)    DEFAULT 'tumu',
    AktifMi             BIT             DEFAULT 1
);

CREATE TABLE DevriyeLoglari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    RotaId              INT             REFERENCES DevriyeRotalari(Id),
    PersonelId          INT             NOT NULL REFERENCES Kullanicilar(Id),
    BaslangicZamani     DATETIME        NOT NULL,
    BitisZamani         DATETIME,
    Durum               NVARCHAR(20)    DEFAULT 'devam_ediyor',
    Notlar              NVARCHAR(MAX)
);

CREATE TABLE VardiyaDevirLoglari (
    Id                          INT             PRIMARY KEY IDENTITY,
    PersonelId                  INT             NOT NULL REFERENCES Personeller(Id),
    CikanPersonelId             INT             NOT NULL REFERENCES Personeller(Id),
    VardiyaTarihi               DATE            NOT NULL,
    Notlar                      NVARCHAR(MAX),
    OlaySayisi                  INT             DEFAULT 0,
    YoniciBilgilendirildiMi     BIT             DEFAULT 0
);
