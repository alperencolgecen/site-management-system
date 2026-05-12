CREATE TABLE HesapPlani (
    Id                  INT             PRIMARY KEY IDENTITY,
    HesapKodu           NVARCHAR(20)    NOT NULL UNIQUE,   -- 100.01.001
    HesapAdi            NVARCHAR(200)   NOT NULL,
    HesapTipi           NVARCHAR(30),   -- Aktif | Pasif | Gelir | Gider
    UstHesapId          INT             REFERENCES HesapPlani(Id),
    Seviye              INT,
    KontrolHesabiMi     BIT             DEFAULT 0,
    ParaBirimiKodu      NVARCHAR(3)     DEFAULT 'TRY'
);

CREATE TABLE MaliYillar (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    Yil                     SMALLINT        NOT NULL,
    BaslangicTarihi         DATE            NOT NULL,
    BitisTarihi             DATE            NOT NULL,
    KapandiMi               BIT             DEFAULT 0,
    KapanmaZamani           DATETIME,
    KapatanKullaniciId      INT             REFERENCES Kullanicilar(Id)
);

CREATE TABLE AidatKategorileri (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    KategoriAdi         NVARCHAR(100)   NOT NULL,
    Kod                 NVARCHAR(30)    NOT NULL,
    TekrarlayanMi       BIT             DEFAULT 1
);

CREATE TABLE AidatTahakkuklari (
    Id                  INT             PRIMARY KEY IDENTITY,
    BirimId             INT             NOT NULL REFERENCES Birimler(Id),
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    AidatKategoriId     INT             NOT NULL REFERENCES AidatKategorileri(Id),
    MaliYilId           INT             NOT NULL REFERENCES MaliYillar(Id),
    DonemAy             SMALLINT        NOT NULL CHECK (DonemAy BETWEEN 1 AND 12),
    DonemYil            SMALLINT        NOT NULL,
    Tutar               DECIMAL(12,2)   NOT NULL,
    ParaBirimi          CHAR(3)         DEFAULT 'TRY',
    SonOdemeTarihi      DATE,
    Durum               NVARCHAR(20)    DEFAULT 'beklemede',   -- beklemede | odendi | gecikmis
    OdenenTutar         DECIMAL(12,2)   DEFAULT 0,
    BorcHesapId         INT             REFERENCES HesapPlani(Id),
    AlacakHesapId       INT             REFERENCES HesapPlani(Id),
    Notlar              NVARCHAR(MAX)
);

CREATE INDEX IX_AidatTahakkuk_BirimId   ON AidatTahakkuklari(BirimId);
CREATE INDEX IX_AidatTahakkuk_Durum     ON AidatTahakkuklari(Durum);

CREATE TABLE OdemeYontemleri (
    Id                      INT             PRIMARY KEY IDENTITY,
    Kod                     NVARCHAR(30)    NOT NULL UNIQUE,
    Etiket                  NVARCHAR(80)    NOT NULL,   -- Nakit | KrediKarti | EFT | IBAN
    IslemUcretOrani         DECIMAL(5,4)    DEFAULT 0
);

CREATE TABLE BankaHesaplari (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    HesapAdi                NVARCHAR(150)   NOT NULL,
    BankaAdi                NVARCHAR(100),
    IBAN                    NVARCHAR(34),
    HesapTipi               NVARCHAR(30)    DEFAULT 'vadesiz',
    ParaBirimiKodu          NVARCHAR(3)     DEFAULT 'TRY',
    MevcutBakiye            DECIMAL(15,2)   DEFAULT 0,
    SonMutabakatTarihi      DATETIME,
    AktifMi                 BIT             DEFAULT 1
);

CREATE TABLE KasaSandiklari (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    KasaAdi                 NVARCHAR(100)   NOT NULL,
    SorumluKullaniciId      INT             NOT NULL REFERENCES Kullanicilar(Id),
    MevcutBakiye            DECIMAL(12,2)   DEFAULT 0,
    ParaBirimiKodu          NVARCHAR(3)     DEFAULT 'TRY',
    AktifMi                 BIT             DEFAULT 1
);

CREATE TABLE Odemeler (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    BirimId                 INT             REFERENCES Birimler(Id),
    SakinId                 INT             REFERENCES Sakinler(Id),
    TahakkukId              INT             REFERENCES AidatTahakkuklari(Id),
    OdemeYontemiId          INT             NOT NULL REFERENCES OdemeYontemleri(Id),
    BankaHesapId            INT             REFERENCES BankaHesaplari(Id),
    KasaSandikId            INT             REFERENCES KasaSandiklari(Id),
    Tutar                   DECIMAL(12,2)   NOT NULL,
    ParaBirimi              CHAR(3)         DEFAULT 'TRY',
    OdemeTarihi             DATE            NOT NULL,
    ReferansNumarasi        NVARCHAR(100),
    MakbuzNo                NVARCHAR(50),
    MakbuzDosyaUrl          NVARCHAR(MAX),
    KaydedenKullaniciId     INT             REFERENCES Kullanicilar(Id),
    Notlar                  NVARCHAR(MAX)
);

CREATE INDEX IX_Odemeler_OdemeTarihi    ON Odemeler(OdemeTarihi);
CREATE INDEX IX_Odemeler_SakinId        ON Odemeler(SakinId);

CREATE TABLE Tedarikciler (
    Id                          INT             PRIMARY KEY IDENTITY,
    SiteId                      INT             NOT NULL REFERENCES Siteler(Id),
    SirketAdi                   NVARCHAR(200)   NOT NULL,
    VergiNumarasi               NVARCHAR(20),
    YetkiliKisi                 NVARCHAR(150),
    Telefon                     NVARCHAR(20),
    Eposta                      NVARCHAR(255),
    Adres                       NVARCHAR(MAX),
    IBAN                        NVARCHAR(34),
    Kategori                    NVARCHAR(80),   -- Elektrik | Asansor | Peyzaj
    SozlesmeBaslangicTarihi     DATETIME,
    SozlesmeBitisTarihi         DATETIME,
    PerformansPuani             DECIMAL(3,2),
    MevcutBakiye                DECIMAL(12,2)   DEFAULT 0,
    SigortaPoliceUrl            NVARCHAR(MAX),
    Degerlendirme               SMALLINT        CHECK (Degerlendirme BETWEEN 1 AND 5),
    Notlar                      NVARCHAR(MAX)
);

CREATE TABLE TedarikciSozlesmeleri (
    Id                  INT             PRIMARY KEY IDENTITY,
    TedarikciId         INT             NOT NULL REFERENCES Tedarikciler(Id),
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    SozlesmeTipi        NVARCHAR(100),
    AylikUcret          DECIMAL(18,2),
    SozlesmeDosyaUrl    NVARCHAR(MAX),
    BaslangicTarihi     DATE,
    BitisTarihi         DATE,
    YenilemeTarihi      DATE
);

CREATE TABLE GiderKategorileri (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    KategoriAdi         NVARCHAR(100)   NOT NULL,
    UstId               INT             REFERENCES GiderKategorileri(Id),
    Kod                 NVARCHAR(30)
);

CREATE TABLE Faturalar (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    TedarikciId             INT             REFERENCES Tedarikciler(Id),
    FaturaNo                NVARCHAR(80)    NOT NULL,
    FaturaTarihi            DATE            NOT NULL,
    SonOdemeTarihi          DATE,
    GiderKategoriId         INT             REFERENCES GiderKategorileri(Id),
    AraToplam               DECIMAL(12,2)   NOT NULL,
    VergiTutari             DECIMAL(12,2)   DEFAULT 0,
    GenelToplam             DECIMAL(12,2)   NOT NULL,
    ParaBirimi              CHAR(3)         DEFAULT 'TRY',
    Durum                   NVARCHAR(20)    DEFAULT 'beklemede',   -- beklemede | onaylandi | odendi
    OdemeTarihi             DATE,
    OnaylayanKullaniciId    INT             REFERENCES Kullanicilar(Id),
    DosyaUrl                NVARCHAR(MAX),
    Notlar                  NVARCHAR(MAX)
);

CREATE TABLE FaturaOdemeleri (
    Id                      INT             PRIMARY KEY IDENTITY,
    FaturaId                INT             NOT NULL REFERENCES Faturalar(Id),
    BankaHesapId            INT             REFERENCES BankaHesaplari(Id),
    KasaSandikId            INT             REFERENCES KasaSandiklari(Id),
    OdemeTarihi             DATE            NOT NULL,
    Tutar                   DECIMAL(12,2)   NOT NULL,
    ReferansNumarasi        NVARCHAR(100),
    KaydedenKullaniciId     INT             REFERENCES Kullanicilar(Id)
);

CREATE TABLE Giderler (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    TedarikciId             INT             REFERENCES Tedarikciler(Id),
    KategoriId              INT             REFERENCES GiderKategorileri(Id),
    GiderTipi               NVARCHAR(50),
    Tutar                   DECIMAL(18,2)   NOT NULL,
    FaturaNo                NVARCHAR(100),
    FaturaTarihi            DATE,
    SonOdemeTarihi          DATE,
    OdendiMi                BIT             DEFAULT 0,
    BorcHesapId             INT             REFERENCES HesapPlani(Id),
    EkDosyaUrl              NVARCHAR(MAX),
    OnaylayanKullaniciId    INT             REFERENCES Kullanicilar(Id),
    Durum                   NVARCHAR(20)    DEFAULT 'beklemede'
);

CREATE TABLE GiderDagitimlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    GiderId             INT             NOT NULL REFERENCES Giderler(Id),
    BirimId             INT             NOT NULL REFERENCES Birimler(Id),
    DagitimOrani        DECIMAL(18,10),
    Tutar               DECIMAL(18,2)
);

CREATE TABLE BankaIslemleri (
    Id                  INT             PRIMARY KEY IDENTITY,
    BankaHesapId        INT             NOT NULL REFERENCES BankaHesaplari(Id),
    IslemTarihi         DATETIME        NOT NULL,
    Aciklama            NVARCHAR(MAX),
    Borc                DECIMAL(18,2)   DEFAULT 0,
    Alacak              DECIMAL(18,2)   DEFAULT 0,
    Bakiye              DECIMAL(18,2),
    MutabikEdildiMi     BIT             DEFAULT 0,
    GiderId             INT             REFERENCES Giderler(Id),
    OdemeId             INT             REFERENCES Odemeler(Id)
);

CREATE TABLE KasaIslemleri (
    Id                  INT             PRIMARY KEY IDENTITY,
    KasaSandikId        INT             NOT NULL REFERENCES KasaSandiklari(Id),
    IslemTipi           NVARCHAR(20)    NOT NULL,   -- Giris | Cikis | Duzeltme
    Tutar               DECIMAL(18,2)   NOT NULL,
    Aciklama            NVARCHAR(MAX),
    IlgiliOdemeId       INT             REFERENCES Odemeler(Id),
    IlgiliGiderId       INT             REFERENCES Giderler(Id),
    IslemZamani         DATETIME        DEFAULT GETDATE()
);

CREATE TABLE YevmiyeFisleri (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    YevmiyeTarihi           DATETIME        NOT NULL,
    Aciklama                NVARCHAR(MAX),
    ReferansTipi            NVARCHAR(30),   -- Odeme | Gider | Tahakkuk
    ReferansId              INT,
    ToplamBorc              DECIMAL(18,2)   DEFAULT 0,
    ToplamAlacak            DECIMAL(18,2)   DEFAULT 0,
    KaydedenKullaniciId     INT             NOT NULL REFERENCES Kullanicilar(Id)
);

CREATE TABLE YevmiyeSatirlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    YevmiyeFisId        INT             NOT NULL REFERENCES YevmiyeFisleri(Id),
    HesapId             INT             NOT NULL REFERENCES HesapPlani(Id),
    Borc                DECIMAL(18,2)   DEFAULT 0,
    Alacak              DECIMAL(18,2)   DEFAULT 0,
    Aciklama            NVARCHAR(MAX)
);

CREATE TABLE BütcePlanlari (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    MaliYilId               INT             NOT NULL REFERENCES MaliYillar(Id),
    GiderKategoriId         INT             REFERENCES GiderKategorileri(Id),
    HesapId                 INT             REFERENCES HesapPlani(Id),
    PlanlananTutar          DECIMAL(12,2)   NOT NULL,
    GerceklesenTutar        DECIMAL(12,2)   DEFAULT 0,
    AylikBütceTutarlari     NVARCHAR(MAX),  -- JSON [12 elemanlı dizi]
    Notlar                  NVARCHAR(MAX)
);

CREATE TABLE VergiTanimlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    VergiAdi            NVARCHAR(50)    NOT NULL,   -- KDV | Stopaj | Damga
    VergiOrani          DECIMAL(5,2)    NOT NULL,
    GeriAlinabilirMi    BIT             DEFAULT 0
);

CREATE TABLE IndirimKurallari (
    Id                          INT             PRIMARY KEY IDENTITY,
    SiteId                      INT             NOT NULL REFERENCES Siteler(Id),
    KuralAdi                    NVARCHAR(100)   NOT NULL,
    GecikmeFaizOraniAylik       DECIMAL(5,2),
    ErkenOdemeIndirimOrani      DECIMAL(5,2),
    HosgöruSuresiGun            INT             DEFAULT 0
);

CREATE TABLE GecikmeFaiziKurallari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    AidatKategoriId     INT             REFERENCES AidatKategorileri(Id),
    GunlukOranYuzde     DECIMAL(5,4)    NOT NULL,
    HosgöruGunleri      SMALLINT        DEFAULT 0,
    BileşikFaizMi       BIT             DEFAULT 0,
    YururluktenDate     DATE            NOT NULL,
    YururlugeDate       DATE
);

CREATE TABLE GecikmeFaiziTahakkuklari (
    Id                      INT             PRIMARY KEY IDENTITY,
    TahakkukId              INT             NOT NULL REFERENCES AidatTahakkuklari(Id),
    KuralId                 INT             NOT NULL REFERENCES GecikmeFaiziKurallari(Id),
    HesaplamaTarihi         DATE            NOT NULL,
    GecikmeGunSayisi        INT             NOT NULL,
    AnaTutar                DECIMAL(12,2)   NOT NULL,
    GecikmeFaizTutari       DECIMAL(12,2)   NOT NULL,
    AffedildiMi             BIT             DEFAULT 0,
    AffedenKullaniciId      INT             REFERENCES Kullanicilar(Id)
);

CREATE TABLE Avukatlar (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    BaroNo              NVARCHAR(30),
    SirketAdi           NVARCHAR(200),
    Ad                  NVARCHAR(80)    NOT NULL,
    Soyad               NVARCHAR(80)    NOT NULL,
    Telefon             NVARCHAR(20),
    Eposta              NVARCHAR(255),
    UzmanlikAlani       NVARCHAR(100),
    SaatlikUcret        DECIMAL(10,2),
    VekaletUcreti       DECIMAL(12,2),
    AktifMi             BIT             DEFAULT 1
);

CREATE TABLE HukukiTakipler (
    Id                  INT             PRIMARY KEY IDENTITY,
    BirimId             INT             NOT NULL REFERENCES Birimler(Id),
    SakinId             INT             NOT NULL REFERENCES Sakinler(Id),
    ToplamBorc          DECIMAL(18,2)   NOT NULL,
    AvukatId            INT             REFERENCES Avukatlar(Id),
    DavaDosyaNo         NVARCHAR(100),
    Durum               NVARCHAR(30)    DEFAULT 'HukukiÖncesi',   -- HukukiÖncesi | IhtarGonderildi | HukukiIslem
    Notlar              NVARCHAR(MAX)
);

CREATE TABLE IcraDosyalari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    BirimId             INT             NOT NULL REFERENCES Birimler(Id),
    SakinId             INT             NOT NULL REFERENCES Sakinler(Id),
    AvukatId            INT             REFERENCES Avukatlar(Id),
    DavaNo              NVARCHAR(50)    NOT NULL,
    MahkemeAdi          NVARCHAR(200),
    AcilmaTarihi        DATE            NOT NULL,
    BorcTutari          DECIMAL(12,2)   NOT NULL,
    FaizTutari          DECIMAL(12,2)   DEFAULT 0,
    ToplamTalep         DECIMAL(12,2)   NOT NULL,
    Durum               NVARCHAR(40)    DEFAULT 'aktif',
    KapanmaTarihi       DATE,
    Notlar              NVARCHAR(MAX)
);

CREATE TABLE HukukiIhtarlar (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    BirimId             INT             NOT NULL REFERENCES Birimler(Id),
    SakinId             INT             NOT NULL REFERENCES Sakinler(Id),
    AvukatId            INT             REFERENCES Avukatlar(Id),
    IhtarTipi           NVARCHAR(50)    NOT NULL,
    GondermeTarihi      DATE            NOT NULL,
    BorcTutari          DECIMAL(12,2)   NOT NULL,
    Durum               NVARCHAR(30)    DEFAULT 'gonderildi',
    Notlar              NVARCHAR(MAX),
    DosyaUrl            NVARCHAR(MAX)
);

CREATE TABLE BorcTakipleri (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id),
    BirimId                 INT             NOT NULL REFERENCES Birimler(Id),
    SakinId                 INT             NOT NULL REFERENCES Sakinler(Id),
    TakipTipi               NVARCHAR(40)    NOT NULL,
    TakipTarihi             DATE            NOT NULL,
    Sonuc                   NVARCHAR(100),
    SonrakiIslem            NVARCHAR(100),
    SonrakiIslemTarihi      DATE,
    AtananKullaniciId       INT             REFERENCES Kullanicilar(Id),
    Notlar                  NVARCHAR(MAX)
);

CREATE TABLE BorcTaksitlendirmeleri (
    Id                  INT             PRIMARY KEY IDENTITY,
    SakinId             INT             NOT NULL REFERENCES Sakinler(Id),
    ToplamBorc          DECIMAL(18,2)   NOT NULL,
    TaksitSayisi        INT             NOT NULL,
    TaksitTutari        DECIMAL(18,2)   NOT NULL,
    BaslangicTarihi     DATE            NOT NULL,
    Durum               NVARCHAR(20)    DEFAULT 'aktif'   -- aktif | kapali | temerrut
);

CREATE TABLE OdemePlanlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SakinId             INT             NOT NULL REFERENCES Sakinler(Id),
    ToplamTutar         DECIMAL(18,2)   NOT NULL,
    FaizOrani           DECIMAL(5,2)    DEFAULT 0,
    Durum               NVARCHAR(20)    DEFAULT 'aktif'   -- Aktif | Kapali | Temerrut
);

CREATE TABLE HesapBakiyeleriGunluk (
    Id                  INT             PRIMARY KEY IDENTITY,
    HesapId             INT             NOT NULL REFERENCES HesapPlani(Id),
    BakiyeTarihi        DATE            NOT NULL,
    BorcTutar           DECIMAL(18,2)   DEFAULT 0,
    AlacakTutar         DECIMAL(18,2)   DEFAULT 0,
    KapanisBakiyesi     DECIMAL(18,2),
    CONSTRAINT UQ_HesapGunlukBakiye UNIQUE (HesapId, BakiyeTarihi)
);
