CREATE TABLE IOTCihazlari (
    Id                  INT             PRIMARY KEY IDENTITY,
    OrtakAlanId         INT             NOT NULL REFERENCES OrtakAlanlar(Id) ON DELETE CASCADE,
    CihazTipi           NVARCHAR(30)    NOT NULL,   -- Sicaklik | Nem | Duman | Sizinti | Hareket | Aydinlatma
    CihazMarkasi        NVARCHAR(100),
    MacAdres            NVARCHAR(17)    UNIQUE,     -- XX:XX:XX:XX:XX:XX
    IpAdresi            NVARCHAR(45),
    FirmwareVersiyonu   NVARCHAR(50),
    SonHeartbeat        DATETIME,
    AktifMi             BIT             DEFAULT 1,
    CONSTRAINT CHK_CihazTipi CHECK (CihazTipi IN ('Sicaklik', 'Nem', 'Duman', 'Sizinti', 'Hareket', 'Aydinlatma'))
);

CREATE INDEX IX_IOTCihazlari_OrtakAlan ON IOTCihazlari(OrtakAlanId);
CREATE INDEX IX_IOTCihazlari_Aktif ON IOTCihazlari(AktifMi);
CREATE INDEX IX_IOTCihazlari_MacAdres ON IOTCihazlari(MacAdres);

CREATE TABLE IOTUyarilari (
    Id                      INT             PRIMARY KEY IDENTITY,
    CihazId                 INT             NOT NULL REFERENCES IOTCihazlari(Id) ON DELETE CASCADE,
    UyariTipi               NVARCHAR(30)    NOT NULL,   -- KritikEsik | Ariza | Baglanti | Bakim | PilZayif
    UyariDegeri             NVARCHAR(50),
    OlusturulmaTarihi       DATETIME        DEFAULT GETDATE(),
    CozumZamani             DATETIME,
    OtomatikIsEmriId        INT             REFERENCES IsEmirleri(Id),
    CONSTRAINT CHK_UyariTipi CHECK (UyariTipi IN ('KritikEsik', 'Ariza', 'Baglanti', 'Bakim', 'PilZayif'))
);

CREATE INDEX IX_IOTUyarilari_Cihaz ON IOTUyarilari(CihazId);
CREATE INDEX IX_IOTUyarilari_Tarih ON IOTUyarilari(OlusturulmaTarihi);
CREATE INDEX IX_IOTUyarilari_Cihaz_Tarih ON IOTUyarilari(CihazId, OlusturulmaTarihi);

CREATE TRIGGER TR_IOTCihaz_Heartbeat 
ON IOTCihazlari 
AFTER UPDATE
AS
BEGIN
    IF UPDATE(SonHeartbeat)
    BEGIN
        UPDATE IOTCihazlari 
        SET AktifMi = CASE 
            WHEN SonHeartbeat < DATEADD(MINUTE, -30, GETDATE()) THEN 0 
            ELSE 1 
        END
        WHERE Id IN (SELECT Id FROM inserted);
    END
END;

CREATE TABLE IOTCihazLoglari (
    Id INT PRIMARY KEY IDENTITY,
    CihazId INT NOT NULL REFERENCES IOTCihazlari(Id),
    IslemTipi NVARCHAR(20) NOT NULL, -- INSERT, UPDATE, DELETE
    EskiData NVARCHAR(MAX),
    YeniData NVARCHAR(MAX),
    IslemZamani DATETIME DEFAULT GETDATE(),
    KullaniciId INT REFERENCES Kullanicilar(Id)
);

CREATE INDEX IX_IOTCihazLoglari_Cihaz ON IOTCihazLoglari(CihazId);
CREATE INDEX IX_IOTCihazLoglari_Tarih ON IOTCihazLoglari(IslemZamani);