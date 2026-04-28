CREATE TABLE Duyurular (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id) ON DELETE CASCADE,
    Baslik                  NVARCHAR(200)   NOT NULL,
    Icerik                  NVARCHAR(MAX)   NOT NULL,
    Kategori                NVARCHAR(50),
    DuyuruTipi              NVARCHAR(50),
    Oncelik                 NVARCHAR(20)    DEFAULT 'normal',   -- dusuk | normal | yuksek | acil
    HedefKitle              NVARCHAR(30)    DEFAULT 'tumu',     -- tumu | sahipler | kiracilar | personel
    YayinlayanKullaniciId   INT             NOT NULL REFERENCES Kullanicilar(Id),
    YayinTarihi             DATETIME,
    SonGecerlilikTarihi     DATETIME,
    EkDosyaUrl              NVARCHAR(MAX),
    SabitlendiMi            BIT             DEFAULT 0,
    CONSTRAINT CHK_Oncelik CHECK (Oncelik IN ('dusuk', 'normal', 'yuksek', 'acil')),
    CONSTRAINT CHK_HedefKitle CHECK (HedefKitle IN ('tumu', 'sahipler', 'kiracilar', 'personel'))
);

CREATE TABLE DuyuruOkumaKayitlari (
    DuyuruId                INT             NOT NULL REFERENCES Duyurular(Id) ON DELETE CASCADE,
    KullaniciId             INT             NOT NULL REFERENCES Kullanicilar(Id),
    OkumaZamani             DATETIME        DEFAULT GETDATE(),
    PRIMARY KEY (DuyuruId, KullaniciId)
);

CREATE TABLE Mesajlar (
    Id                  INT             PRIMARY KEY IDENTITY,
    GonderenId          INT             NOT NULL REFERENCES Kullanicilar(Id),
    AliciId             INT             REFERENCES Kullanicilar(Id),
    BirimId             INT             REFERENCES Birimler(Id),
    Konu                NVARCHAR(200),
    MesajGovde          NVARCHAR(MAX)   NOT NULL,
    UstMesajId          INT             REFERENCES Mesajlar(Id),
    OkunduMu            BIT             DEFAULT 0,
    GonderimZamani      DATETIME        DEFAULT GETDATE(),
    CONSTRAINT CHK_AliciBirim CHECK (
        (AliciId IS NOT NULL AND BirimId IS NULL) OR 
        (AliciId IS NULL AND BirimId IS NOT NULL) OR
        (AliciId IS NOT NULL AND BirimId IS NOT NULL)
    )
);

CREATE TABLE BildirimSablonlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             REFERENCES Siteler(Id),
    SablonAdi           NVARCHAR(100)   NOT NULL,
    Kanal               NVARCHAR(20)    NOT NULL,   -- Eposta | SMS | Push
    OlayTipi            NVARCHAR(80)    NOT NULL,
    Konu                NVARCHAR(250),
    GovdeSablon         NVARCHAR(MAX)   NOT NULL,
    AktifMi             BIT             DEFAULT 1
);

CREATE TABLE BildirimLoglari (
    Id                      INT             PRIMARY KEY IDENTITY,
    SiteId                  INT             NOT NULL REFERENCES Siteler(Id) ON DELETE CASCADE,
    SablonId                INT             REFERENCES BildirimSablonlari(Id),
    Kanal                   NVARCHAR(20)    NOT NULL,
    AliciKullaniciId        INT             REFERENCES Kullanicilar(Id),
    AliciSakinId            INT             REFERENCES Sakinler(Id),
    AliciAdres              NVARCHAR(255)   NOT NULL,
    Konu                    NVARCHAR(250),
    Govde                   NVARCHAR(MAX)   NOT NULL,
    Durum                   NVARCHAR(20)    DEFAULT 'beklemede',   -- beklemede | gonderildi | basarisiz
    GonderilmeZamani        DATETIME,
    BasarisizlikSebebi      NVARCHAR(MAX),
    CONSTRAINT CHK_Durum CHECK (Durum IN ('beklemede', 'gonderildi', 'basarisiz'))
);

CREATE TABLE Bultenler (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id) ON DELETE CASCADE,
    SayiNo              INT             NOT NULL,
    Baslik              NVARCHAR(200)   NOT NULL,
    IcerikHtml          NVARCHAR(MAX),
    YayinlanmaTarihi    DATETIME
);

CREATE INDEX IX_BildirimLoglari_Durum   ON BildirimLoglari(Durum);
CREATE INDEX IX_Duyurular_Site ON Duyurular(SiteId);
CREATE INDEX IX_Duyurular_Tarih ON Duyurular(YayinTarihi);
CREATE INDEX IX_Duyurular_Site_Oncelik ON Duyurular(SiteId, Oncelik);
CREATE INDEX IX_Mesajlar_Gonderen ON Mesajlar(GonderenId);
CREATE INDEX IX_Mesajlar_Alici ON Mesajlar(AliciId);
CREATE INDEX IX_BildirimLoglari_Site ON BildirimLoglari(SiteId);