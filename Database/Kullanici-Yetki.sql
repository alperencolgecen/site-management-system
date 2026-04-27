CREATE TABLE Kullanicilar (
    Id                      INT             PRIMARY KEY IDENTITY,
    Eposta                  NVARCHAR(256)   NOT NULL UNIQUE,
    Telefon                 NVARCHAR(20),
    SifreHash               NVARCHAR(MAX)   NOT NULL,
    Ad                      NVARCHAR(80)    NOT NULL,
    Soyad                   NVARCHAR(80)    NOT NULL,
    TCKimlikNo              NVARCHAR(20),
    AvatarUrl               NVARCHAR(MAX),
    TercihEdilenDil         NVARCHAR(10)    DEFAULT 'tr',
    AktifMi                 BIT             DEFAULT 1,
    EpostaOnayTarihi        DATETIME,
    SonGirisTarihi          DATETIME,
    CokFaktorluAktif        BIT             DEFAULT 0,
    IkiFaktorluAktif        BIT             DEFAULT 0,
    SilindiMi               BIT             DEFAULT 0,
    OlusturulmaTarihi       DATETIME        DEFAULT GETDATE(),
    GuncellemeTarihi        DATETIME        DEFAULT GETDATE()
);

CREATE TABLE Roller (
    Id                  INT             PRIMARY KEY IDENTITY,
    RolAdi              NVARCHAR(100)   NOT NULL UNIQUE,
    Aciklama            NVARCHAR(500),
    YetkiSeviyesi       INT,            -- 1: Reddedildi … 5: Tam Erişim
    SistemRolumu        BIT             DEFAULT 0
);

CREATE TABLE Yetkiler (
    Id                  INT             PRIMARY KEY IDENTITY,
    Modul               NVARCHAR(80)    NOT NULL,
    Eylem               NVARCHAR(80)    NOT NULL,
    Kaynak              NVARCHAR(80)    NOT NULL,
    Aciklama            NVARCHAR(MAX)
);

CREATE TABLE RolYetkileri (
    Id                  INT             PRIMARY KEY IDENTITY,
    RolId               INT             NOT NULL REFERENCES Roller(Id),
    YetkiId             INT             NOT NULL REFERENCES Yetkiler(Id),
    CONSTRAINT UQ_RolYetkisi UNIQUE (RolId, YetkiId)
);

CREATE TABLE KullaniciRolleri (
    Id                      INT             PRIMARY KEY IDENTITY,
    KullaniciId             INT             NOT NULL REFERENCES Kullanicilar(Id),
    RolId                   INT             NOT NULL REFERENCES Roller(Id),
    SiteId                  INT             REFERENCES Siteler(Id),
    VerenKullaniciId        INT             REFERENCES Kullanicilar(Id),
    SonGecerlilikTarihi     DATETIME
);

CREATE TABLE KimlikDogrulamaLoglari (
    Id                      INT             PRIMARY KEY IDENTITY,
    KullaniciId             INT             REFERENCES Kullanicilar(Id),
    OlayTipi                NVARCHAR(40)    NOT NULL,   -- Giris | Cikis | SifreSifirlama
    IpAdresi                NVARCHAR(45),
    BasariliMi              BIT             DEFAULT 1,
    BasarisizlikSebebi      NVARCHAR(200),
    OlusturulmaTarihi       DATETIME        DEFAULT GETDATE()
);

CREATE TABLE IpBeyazListe (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    IpAdresi            NVARCHAR(45)    NOT NULL,
    Aciklama            NVARCHAR(200),
    AktifMi             BIT             DEFAULT 1
);