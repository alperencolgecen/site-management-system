CREATE TABLE KullaniciRizalari (
    Id                  INT             PRIMARY KEY IDENTITY,
    KullaniciId         INT             NOT NULL REFERENCES Kullanicilar(Id),
    RizaTipi            NVARCHAR(30)    NOT NULL,   -- SMS | Eposta | KVKK_Metni | VeriPaylasimi
    VerildiMi           BIT             NOT NULL,
    IPAdresi            NVARCHAR(45),
    RizaTarihi          DATETIME        DEFAULT GETDATE(),
    VersiyonNo          NVARCHAR(10)    NOT NULL
);

CREATE TABLE VeriSaklamaPolitikalari (
    Id                  INT             PRIMARY KEY IDENTITY,
    TabloAdi            NVARCHAR(100)   NOT NULL UNIQUE,
    SaklamaSuresiAy     INT             NOT NULL,   -- 0 = süresiz
    EylemTipi           NVARCHAR(20)    NOT NULL    -- KaliciSil | Anonimlestir
);

CREATE TABLE KisiselVeriTalepleri (
    Id                      INT             PRIMARY KEY IDENTITY,
    KullaniciId             INT             NOT NULL REFERENCES Kullanicilar(Id),
    TalepTipi               NVARCHAR(50)    NOT NULL,   -- Sil | Getir | Duzelt | Aktar
    Durum                   NVARCHAR(20)    DEFAULT 'beklemede',
    TalepTarihi             DATETIME        DEFAULT GETDATE(),
    TamamlanmaTarihi        DATETIME,
    IsleyenKullaniciId      INT             REFERENCES Kullanicilar(Id)
);