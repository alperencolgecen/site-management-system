CREATE TABLE EnerjiSayaclari (
    Id                  INT             PRIMARY KEY IDENTITY,
    BirimId             INT             REFERENCES Birimler(Id),
    OrtakAlanId         INT             REFERENCES OrtakAlanlar(Id),
    SayacTipi           NVARCHAR(20)    NOT NULL,   -- Elektrik | Su | DogalGaz | Isi
    SayacSeriNo         NVARCHAR(100),
    SonOkumaTarihi      DATETIME,
    SonOkumaDegeri      DECIMAL(18,4)   DEFAULT 0
);

CREATE TABLE SayacOkumlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    EnerjiSayacId       INT             NOT NULL REFERENCES EnerjiSayaclari(Id),
    OkumaTarihi         DATETIME        NOT NULL,
    OkumaDegeri         DECIMAL(18,4)   NOT NULL,
    Tuketim             DECIMAL(18,4),
    FaturalananTutar    DECIMAL(18,2)
);

CREATE TABLE EnerjiFiyatlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SayacTipi           NVARCHAR(20)    NOT NULL,
    BirimFiyat          DECIMAL(18,4)   NOT NULL,
    GecerlilikTarihi    DATE            NOT NULL
);

CREATE TABLE JeneratorLoglari (
    Id                  INT             PRIMARY KEY IDENTITY,
    SiteId              INT             NOT NULL REFERENCES Siteler(Id),
    CalismaSuresi       DECIMAL(18,2),  -- saat cinsinden
    BaslangicZamani     DATETIME        NOT NULL,
    BitisZamani         DATETIME,
    YakitTuketimLitre   DECIMAL(10,2),
    Notlar              NVARCHAR(MAX)
);