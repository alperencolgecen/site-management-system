CREATE TABLE Sakinler (
    Id                  INT             PRIMARY KEY IDENTITY,
    KullaniciId         INT             REFERENCES Kullanicilar(Id),
    Ad                  NVARCHAR(80)    NOT NULL,
    Soyad               NVARCHAR(80)    NOT NULL,
    TCKimlikNo          NVARCHAR(20),
    DogumTarihi         DATE,
    Cinsiyet            CHAR(1),        -- E | K
    Telefon             NVARCHAR(20),
    Eposta              NVARCHAR(255),
    AcilTelefon         NVARCHAR(20),
    Uyruk               CHAR(2)         DEFAULT 'TR',
    FotoUrl             NVARCHAR(MAX),
    Notlar              NVARCHAR(MAX),
    SilindiMi           BIT             DEFAULT 0,
    OlusturulmaTarihi   DATETIME        DEFAULT GETDATE()
);

CREATE INDEX IX_Sakinler_TCKimlikNo     ON Sakinler(TCKimlikNo);

CREATE TABLE MulkIyeleri (
    Id                  INT             PRIMARY KEY IDENTITY,
    BirimId             INT             NOT NULL REFERENCES Birimler(Id),
    SakinId             INT             NOT NULL REFERENCES Sakinler(Id),
    MulkiyetPayi        DECIMAL(5,4)    DEFAULT 1.0,
    TapuTarihi          DATE,
    TapuNumarasi        NVARCHAR(50),
    AnaSahibiMi         BIT             DEFAULT 1,
    KimdenAlindi        NVARCHAR(200),
    Notlar              NVARCHAR(MAX)
);

CREATE TABLE Kiralamalar (
    Id                          INT             PRIMARY KEY IDENTITY,
    BirimId                     INT             NOT NULL REFERENCES Birimler(Id),
    KiraciId                    INT             NOT NULL REFERENCES Sakinler(Id),
    SahipId                     INT             NOT NULL REFERENCES Sakinler(Id),
    SozlesmeBaslangicTarihi     DATE            NOT NULL,
    SozlesmeBitisTarihi         DATE,
    Aidat                       DECIMAL(12,2),
    Depozito                    DECIMAL(12,2),
    SozlesmeDosyaUrl            NVARCHAR(MAX),
    Notlar                      NVARCHAR(MAX),
    AktifMi                     BIT             DEFAULT 1
);

CREATE TABLE TasinmaKayitlari (
    Id                      INT             PRIMARY KEY IDENTITY,
    BirimId                 INT             NOT NULL REFERENCES Birimler(Id),
    SakinId                 INT             NOT NULL REFERENCES Sakinler(Id),
    OlayTipi                NVARCHAR(20)    NOT NULL,   -- TasinmaGiris | TasinmaCikis
    OlayTarihi              DATE            NOT NULL,
    Sebep                   NVARCHAR(200),
    KaydedenKullaniciId     INT             REFERENCES Kullanicilar(Id),
    Notlar                  NVARCHAR(MAX)
);

CREATE TABLE AileUyeleri (
    Id                  INT             PRIMARY KEY IDENTITY,
    SakinId             INT             NOT NULL REFERENCES Sakinler(Id),
    Ad                  NVARCHAR(80)    NOT NULL,
    Soyad               NVARCHAR(80)    NOT NULL,
    Yakinlik            NVARCHAR(50)    NOT NULL,
    TCKimlikNo          NVARCHAR(20),
    DogumTarihi         DATE,
    Telefon             NVARCHAR(20)
);

CREATE TABLE Araclar (
    Id                  INT             PRIMARY KEY IDENTITY,
    SakinId             INT             NOT NULL REFERENCES Sakinler(Id),
    BirimId             INT             REFERENCES Birimler(Id),
    Plaka               NVARCHAR(20)    NOT NULL UNIQUE,
    Marka               NVARCHAR(60),
    Model               NVARCHAR(60),
    Yil                 SMALLINT,
    Renk                NVARCHAR(40),
    AracTipi            NVARCHAR(30)    DEFAULT 'araba',   -- araba | motosiklet | kamyonet
    RfidEtiket          NVARCHAR(100),
    HgsEtiket           NVARCHAR(100),
    AtanmisParkId       INT             REFERENCES OtoparkAlanlari(Id),
    AktifMi             BIT             DEFAULT 1
);

CREATE INDEX IX_Araclar_Plaka           ON Araclar(Plaka);

CREATE TABLE ErisimKartlari (
    Id                      INT             PRIMARY KEY IDENTITY,
    SakinId                 INT             NOT NULL REFERENCES Sakinler(Id),
    KartUID                 NVARCHAR(100)   UNIQUE,
    KartTipi                NVARCHAR(20),   -- RFID | QR | NFC
    GecerlilikBaslangic     DATETIME,
    GecerlilikBitis         DATETIME,
    EngelliMi               BIT             DEFAULT 0,
    EngellemeSebebi         NVARCHAR(200)
);

CREATE TABLE EvcilHayvanlar (
    Id                  INT             PRIMARY KEY IDENTITY,
    SakinId             INT             NOT NULL REFERENCES Sakinler(Id),
    BirimId             INT             NOT NULL REFERENCES Birimler(Id),
    HayvanAdi           NVARCHAR(60),
    Tur                 NVARCHAR(50),
    Cins                NVARCHAR(80),
    CipNumarasi         NVARCHAR(50),
    AsiTarihi           DATE,
    FotoUrl             NVARCHAR(MAX)
);