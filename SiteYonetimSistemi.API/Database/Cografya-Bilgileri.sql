CREATE TABLE Ulkeler (
    Id             INT           PRIMARY KEY IDENTITY,
    Kod            CHAR(2)       NOT NULL UNIQUE,
    UlkeAdi        NVARCHAR(100) NOT NULL,
    TelefonKodu    NVARCHAR(10)
);

CREATE TABLE Sehirler (
    Id             INT           PRIMARY KEY IDENTITY,
    UlkeId         INT           NOT NULL REFERENCES Ulkeler(Id),
    SehirAdi       NVARCHAR(100) NOT NULL,
    PlakaKodu      NVARCHAR(10)
);

CREATE TABLE Ilceler (
    Id             INT           PRIMARY KEY IDENTITY,
    SehirId        INT           NOT NULL REFERENCES Sehirler(Id),
    IlceAdi        NVARCHAR(100) NOT NULL
);

CREATE TABLE Mahalleler (
    Id             INT           PRIMARY KEY IDENTITY,
    IlceId         INT           NOT NULL REFERENCES Ilceler(Id),
    MahalleAdi     NVARCHAR(100) NOT NULL,
    PostaKodu      NVARCHAR(20)
);