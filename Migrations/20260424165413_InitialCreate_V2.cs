using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SiteYonetimSistemi.API.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate_V2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "BirimTipleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Kod = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Etiket = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BirimTipleri", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "EnerjiFiyatlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SayacTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BirimFiyat = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    GecerlilikTarihi = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EnerjiFiyatlari", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "HesapPlanlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    HesapKodu = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    HesapAdi = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    HesapTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    UstHesapId = table.Column<int>(type: "int", nullable: true),
                    Seviye = table.Column<int>(type: "int", nullable: false),
                    KontrolHesabiMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: false),
                    ParaBirimiKodu = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HesapPlanlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_HesapPlanlari_HesapPlanlari_UstHesapId",
                        column: x => x.UstHesapId,
                        principalTable: "HesapPlanlari",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Kullanicilar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Eposta = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                    Telefon = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    SifreHash = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Ad = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Soyad = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    TCKimlikNo = table.Column<string>(type: "nvarchar(11)", maxLength: 11, nullable: true),
                    AvatarUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    TercihEdilenDil = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false, defaultValue: "tr"),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: true),
                    EpostaOnayTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SonGirisTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CokFaktorluAktif = table.Column<bool>(type: "bit", nullable: false),
                    IkiFaktorluAktif = table.Column<bool>(type: "bit", nullable: false),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Kullanicilar", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "OdemeYontemleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Kod = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Etiket = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    IslemUcretOrani = table.Column<decimal>(type: "decimal(5,4)", nullable: false, defaultValue: 0m)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OdemeYontemleri", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "RefreshTokenlar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    KullaniciId = table.Column<int>(type: "int", nullable: false),
                    Token = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    SonGecerlilikTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    KullanildiMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: false),
                    IpAdresi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RefreshTokenlar", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Roller",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    RolAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    YetkiSeviyesi = table.Column<int>(type: "int", nullable: true),
                    SistemRolumu = table.Column<bool>(type: "bit", nullable: false, defaultValue: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Roller", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "SistemSaglikLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ServisAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SurekliCalismaOrani = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    SonBasarisizlikSebebi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    KontrolZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DurumKodu = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SistemSaglikLoglari", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "SLATanimlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Kategori = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Oncelik = table.Column<int>(type: "int", nullable: false),
                    HedefYanitSuresiDakika = table.Column<int>(type: "int", nullable: false),
                    HedefCozumSuresiDakika = table.Column<int>(type: "int", nullable: false),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SLATanimlari", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Ulkeler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Kod = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    UlkeAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TelefonKodu = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Ulkeler", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "VergiTanimlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    VergiAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    VergiOrani = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    GeriAlinabilirMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_VergiTanimlari", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "VeriSaklamaPolitikalari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TabloAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SaklamaSuresiAy = table.Column<int>(type: "int", nullable: false),
                    EylemTipi = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_VeriSaklamaPolitikalari", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "YedeklemeLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    YedekAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    YedekBoyutuByte = table.Column<long>(type: "bigint", nullable: true),
                    BaslangicZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BitisZamani = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DepolamaSaglayici = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_YedeklemeLoglari", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Yetkiler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Modul = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Eylem = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Kaynak = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Yetkiler", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "HesapBakiyeGunlukleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    HesapId = table.Column<int>(type: "int", nullable: false),
                    BakiyeTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BorcTutar = table.Column<decimal>(type: "decimal(12,2)", nullable: false),
                    AlacakTutar = table.Column<decimal>(type: "decimal(12,2)", nullable: false),
                    KapanisBakiyesi = table.Column<decimal>(type: "decimal(18,2)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HesapBakiyeGunlukleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_HesapBakiyeGunlukleri_HesapPlanlari_HesapId",
                        column: x => x.HesapId,
                        principalTable: "HesapPlanlari",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "IhracatIthalatLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    KullaniciId = table.Column<int>(type: "int", nullable: true),
                    IslemTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DosyaAdi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IslemZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    HataDetayi = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IhracatIthalatLoglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_IhracatIthalatLoglari_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "KimlikDogrulamaLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    KullaniciId = table.Column<int>(type: "int", nullable: true),
                    OlayTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IpAdresi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    BasariliMi = table.Column<bool>(type: "bit", nullable: false),
                    BasarisizlikSebebi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KimlikDogrulamaLoglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_KimlikDogrulamaLoglari_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "KisiselVeriTalepleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    KullaniciId = table.Column<int>(type: "int", nullable: false),
                    TalepTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TalepTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    TamamlanmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    IsleyenKullaniciId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KisiselVeriTalepleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_KisiselVeriTalepleri_Kullanicilar_IsleyenKullaniciId",
                        column: x => x.IsleyenKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_KisiselVeriTalepleri_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "KullaniciRizalari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    KullaniciId = table.Column<int>(type: "int", nullable: false),
                    RizaTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    VerildiMi = table.Column<bool>(type: "bit", nullable: false),
                    IPAdresi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RizaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    VersiyonNo = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KullaniciRizalari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_KullaniciRizalari_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Sakinler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    KullaniciId = table.Column<int>(type: "int", nullable: true),
                    Ad = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Soyad = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    TCKimlikNo = table.Column<string>(type: "nvarchar(11)", maxLength: 11, nullable: true),
                    DogumTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Cinsiyet = table.Column<string>(type: "nvarchar(1)", nullable: true),
                    Telefon = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    Eposta = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    AcilTelefon = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    Uyruk = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false, defaultValue: "TR"),
                    FotoUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Sakinler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Sakinler_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Sehirler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UlkeId = table.Column<int>(type: "int", nullable: false),
                    SehirAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PlakaKodu = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Sehirler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Sehirler_Ulkeler_UlkeId",
                        column: x => x.UlkeId,
                        principalTable: "Ulkeler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "RolYetkileri",
                columns: table => new
                {
                    RolId = table.Column<int>(type: "int", nullable: false),
                    YetkiId = table.Column<int>(type: "int", nullable: false),
                    Id = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RolYetkileri", x => new { x.RolId, x.YetkiId });
                    table.ForeignKey(
                        name: "FK_RolYetkileri_Roller_RolId",
                        column: x => x.RolId,
                        principalTable: "Roller",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_RolYetkileri_Yetkiler_YetkiId",
                        column: x => x.YetkiId,
                        principalTable: "Yetkiler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "AileUyeleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    Ad = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Soyad = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Yakinlik = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    TCKimlikNo = table.Column<string>(type: "nvarchar(11)", maxLength: 11, nullable: true),
                    DogumTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Telefon = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AileUyeleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AileUyeleri_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "BorcTaksitlendirmeleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    ToplamBorc = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TaksitSayisi = table.Column<int>(type: "int", nullable: false),
                    TaksitTutari = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    BaslangicTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BorcTaksitlendirmeleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BorcTaksitlendirmeleri_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "ErisimKartlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    KartUID = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    KartTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    GecerlilikBaslangic = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GecerlilikBitis = table.Column<DateTime>(type: "datetime2", nullable: true),
                    EngelliMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: false),
                    EngellemeSebebi = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ErisimKartlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ErisimKartlari_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Misafirler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    MisafirAd = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    MisafirTCKimlik = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PlanlananGiris = table.Column<DateTime>(type: "datetime2", nullable: true),
                    GercekGiris = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CikisZamani = table.Column<DateTime>(type: "datetime2", nullable: true),
                    AracPlaka = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Misafirler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Misafirler_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "OdemePlanlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    ToplamTutar = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    FaizOrani = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OdemePlanlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OdemePlanlari_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Ilceler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SehirId = table.Column<int>(type: "int", nullable: false),
                    IlceAdi = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Ilceler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Ilceler_Sehirler_SehirId",
                        column: x => x.SehirId,
                        principalTable: "Sehirler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Mahalleler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    IlceId = table.Column<int>(type: "int", nullable: false),
                    MahalleAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PostaKodu = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Mahalleler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Mahalleler_Ilceler_IlceId",
                        column: x => x.IlceId,
                        principalTable: "Ilceler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Siteler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteAdi = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    TuzelAd = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    VergiNumarasi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    MahalleId = table.Column<int>(type: "int", nullable: true),
                    AdresSatiri = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    KoordinatEnlem = table.Column<decimal>(type: "decimal(10,7)", nullable: false),
                    KoordinatBoylam = table.Column<decimal>(type: "decimal(10,7)", nullable: false),
                    ToplamBirimSayisi = table.Column<int>(type: "int", nullable: false),
                    KurulusTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    YonetimTipi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    LogoUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    InsaatYili = table.Column<short>(type: "smallint", nullable: true),
                    ToplamArsaAlani = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Siteler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Siteler_Mahalleler_MahalleId",
                        column: x => x.MahalleId,
                        principalTable: "Mahalleler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "AidatKategorileri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KategoriAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Kod = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    TekrarlayanMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AidatKategorileri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AidatKategorileri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Anketler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    Baslik = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OlusturanKullaniciId = table.Column<int>(type: "int", nullable: false),
                    BaslangicTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    BitisTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    AnonimMi = table.Column<bool>(type: "bit", nullable: false),
                    HedefKitle = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Anketler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Anketler_Kullanicilar_OlusturanKullaniciId",
                        column: x => x.OlusturanKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Anketler_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "ApiAnahtarlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    AnahtarAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    HashlenmisAnahtar = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Yetkiler = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SonKullanmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    OlusturanKullaniciId = table.Column<int>(type: "int", nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ApiAnahtarlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ApiAnahtarlari_Kullanicilar_OlusturanKullaniciId",
                        column: x => x.OlusturanKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ApiAnahtarlari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "ApiEntegrasyonlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    ServisAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BaseUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ApiKeySifreli = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Yapilandirma = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false),
                    SonSyncZamani = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ApiEntegrasyonlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ApiEntegrasyonlari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Avukatlar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    BaroNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SirketAdi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Ad = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Soyad = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Telefon = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Eposta = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    UzmanlikAlani = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SaatlikUcret = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    VekaletUcreti = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Avukatlar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Avukatlar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "BakimKategorileri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KategoriAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    UstId = table.Column<int>(type: "int", nullable: true),
                    UstKategoriId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BakimKategorileri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BakimKategorileri_BakimKategorileri_UstKategoriId",
                        column: x => x.UstKategoriId,
                        principalTable: "BakimKategorileri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BakimKategorileri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "BankaHesaplari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    HesapAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    BankaAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    IBAN = table.Column<string>(type: "nvarchar(34)", maxLength: 34, nullable: false),
                    HesapTipi = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false, defaultValue: "vadesiz"),
                    ParaBirimiKodu = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false, defaultValue: "TRY"),
                    MevcutBakiye = table.Column<decimal>(type: "decimal(18,2)", nullable: false, defaultValue: 0m),
                    SonMutabakatTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BankaHesaplari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BankaHesaplari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "BelgeKasalari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    Baslik = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BelgeTipi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IlgiliTablo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IlgiliId = table.Column<int>(type: "int", nullable: true),
                    DosyaUrl = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DosyaBoyutuByte = table.Column<long>(type: "bigint", nullable: true),
                    MimeType = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    YukleyenKullaniciId = table.Column<int>(type: "int", nullable: false),
                    YuklenmeTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    SonGecerlilikTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    YayinlayanKurum = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BelgeKasalari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BelgeKasalari_Kullanicilar_YukleyenKullaniciId",
                        column: x => x.YukleyenKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BelgeKasalari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "BelgeSablonlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    SablonAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SablonTipi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SablonDosyaUrl = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Degiskenler = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BelgeSablonlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BelgeSablonlari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "BildirimSablonlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: true),
                    SablonAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Kanal = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    OlayTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Konu = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GovdeSablon = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BildirimSablonlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BildirimSablonlari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Bultenler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    SayiNo = table.Column<int>(type: "int", nullable: false),
                    Baslik = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IcerikHtml = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    YayinlanmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Bultenler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Bultenler_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "DenetimLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KullaniciId = table.Column<int>(type: "int", nullable: false),
                    Eylem = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    VarlikAd = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    VarlikId = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    EskiDegerler = table.Column<string>(type: "nvarchar(4000)", maxLength: 4000, nullable: true),
                    YeniDegerler = table.Column<string>(type: "nvarchar(4000)", maxLength: 4000, nullable: true),
                    DegisenAlanlar = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    IpAdresi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    ZamanDamgasi = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DenetimLoglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_DenetimLoglari_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_DenetimLoglari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Departmanlar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    DepartmanAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    YoneticiId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Departmanlar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Departmanlar_Kullanicilar_YoneticiId",
                        column: x => x.YoneticiId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Departmanlar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "DevriyeRotalari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    RotAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    KontrolNoktalari = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    VardiyaTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DevriyeRotalari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_DevriyeRotalari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Duyurular",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    Baslik = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Icerik = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Kategori = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    DuyuruTipi = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    Oncelik = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false, defaultValue: "normal"),
                    HedefKitle = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: false, defaultValue: "tumu"),
                    YayinlayanKullaniciId = table.Column<int>(type: "int", nullable: false),
                    YayinTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SonGecerlilikTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    EkDosyaUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    SabitlendiMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: false),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Duyurular", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Duyurular_Kullanicilar_YayinlayanKullaniciId",
                        column: x => x.YayinlayanKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Duyurular_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "EpostaSablonlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    SablonAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Konu = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GovdeHtml = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Degiskenler = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EpostaSablonlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_EpostaSablonlari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Etaplar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    EtapAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    EtapNo = table.Column<short>(type: "smallint", nullable: false),
                    TeslimTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ToplamBlokSayisi = table.Column<int>(type: "int", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Etaplar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Etaplar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "GenelToplantilar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    ToplantiTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ToplantiTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Konum = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Gundem = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ToplamBirim = table.Column<int>(type: "int", nullable: false),
                    KatilanBirim = table.Column<int>(type: "int", nullable: false),
                    NisapKarsilandiMi = table.Column<bool>(type: "bit", nullable: false),
                    TutanakDosyaUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GenelToplantilar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_GenelToplantilar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "GiderKategorileri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KategoriAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    UstId = table.Column<int>(type: "int", nullable: true),
                    Kod = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GiderKategorileri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_GiderKategorileri_GiderKategorileri_UstId",
                        column: x => x.UstId,
                        principalTable: "GiderKategorileri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_GiderKategorileri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "GirisKapilari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KapiAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    KapiTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    KameraIp = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GirisKapilari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_GirisKapilari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "HizmetSaglayicilar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    SaglayiciAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Kategori = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IletisimTelefonu = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    WebSitesi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SakinlerIcinIndirimKodu = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HizmetSaglayicilar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_HizmetSaglayicilar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "IndirimKurallari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KuralAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    GecikmeFaizOraniAylik = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ErkenOdemeIndirimOrani = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    HosgöruSuresiGun = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IndirimKurallari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_IndirimKurallari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "IpBeyazListeleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    IpAdresi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IpBeyazListeleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_IpBeyazListeleri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "JeneratorLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    CalismaSuresi = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    BaslangicZamani = table.Column<DateTime>(type: "datetime2", nullable: true),
                    BitisZamani = table.Column<DateTime>(type: "datetime2", nullable: true),
                    YakitTuketimLitre = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_JeneratorLoglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_JeneratorLoglari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "KasaSandiklari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KasaAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    SorumluKullaniciId = table.Column<int>(type: "int", nullable: false),
                    MevcutBakiye = table.Column<decimal>(type: "decimal(18,2)", nullable: false, defaultValue: 0m),
                    ParaBirimiKodu = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false, defaultValue: "TRY"),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KasaSandiklari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_KasaSandiklari_Kullanicilar_SorumluKullaniciId",
                        column: x => x.SorumluKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_KasaSandiklari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "KayipBuluntular",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    EsyaAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    BulunmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BulunmaKonumu = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TalepEdenKullaniciId = table.Column<int>(type: "int", nullable: true),
                    TalepTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    FotoUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KayipBuluntular", x => x.Id);
                    table.ForeignKey(
                        name: "FK_KayipBuluntular_Kullanicilar_TalepEdenKullaniciId",
                        column: x => x.TalepEdenKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_KayipBuluntular_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "KullaniciRolleri",
                columns: table => new
                {
                    KullaniciId = table.Column<int>(type: "int", nullable: false),
                    RolId = table.Column<int>(type: "int", nullable: false),
                    SiteId = table.Column<int>(type: "int", nullable: true),
                    VerenKullaniciId = table.Column<int>(type: "int", nullable: true),
                    SonGecerlilikTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SiteId1 = table.Column<int>(type: "int", nullable: true),
                    Id = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KullaniciRolleri", x => new { x.KullaniciId, x.RolId });
                    table.ForeignKey(
                        name: "FK_KullaniciRolleri_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_KullaniciRolleri_Roller_RolId",
                        column: x => x.RolId,
                        principalTable: "Roller",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_KullaniciRolleri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_KullaniciRolleri_Siteler_SiteId1",
                        column: x => x.SiteId1,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "MaliYillar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    Yil = table.Column<short>(type: "smallint", nullable: false),
                    BaslangicTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BitisTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    KapandiMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: false),
                    KapanmaZamani = table.Column<DateTime>(type: "datetime2", nullable: true),
                    KapatanKullaniciId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MaliYillar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MaliYillar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Olaylar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    BildirenKullaniciId = table.Column<int>(type: "int", nullable: false),
                    OlayTipi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GerceklesmeZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PolisBildirildiMi = table.Column<bool>(type: "bit", nullable: false),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Olaylar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Olaylar_Kullanicilar_BildirenKullaniciId",
                        column: x => x.BildirenKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Olaylar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "OylamaSistemleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    Baslik = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BaslangicTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    BitisTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    AnonimMi = table.Column<bool>(type: "bit", nullable: false),
                    HedefKitle = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    KatilimOrani = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    OlusturanKullaniciId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OylamaSistemleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OylamaSistemleri_Kullanicilar_OlusturanKullaniciId",
                        column: x => x.OlusturanKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_OylamaSistemleri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "RaporTanimlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    RaporAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SorguTanimi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ZamanlamaCron = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CiktiFormati = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RaporTanimlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_RaporTanimlari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "SistemAyarlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: true),
                    AyarAnahtari = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    AyarDegeri = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AyarTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    HerkeseAcikMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SistemAyarlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SistemAyarlari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "SosyalEtkinlikler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    EtkinlikAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    EtkinlikTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Konum = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Aciklama = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Kapasite = table.Column<int>(type: "int", nullable: true),
                    UcretliMi = table.Column<bool>(type: "bit", nullable: false),
                    Ucret = table.Column<decimal>(type: "decimal(18,2)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SosyalEtkinlikler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SosyalEtkinlikler_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "SSSler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    Soru = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Cevap = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SiraNo = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SSSler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SSSler_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Tedarikciler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    SirketAdi = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    VergiNumarasi = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    YetkiliKisi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Telefon = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    Eposta = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    Adres = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IBAN = table.Column<string>(type: "nvarchar(34)", maxLength: 34, nullable: true),
                    Kategori = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    SozlesmeBaslangicTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SozlesmeBitisTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    PerformansPuani = table.Column<decimal>(type: "decimal(3,2)", nullable: true),
                    MevcutBakiye = table.Column<decimal>(type: "decimal(18,2)", nullable: false, defaultValue: 0m),
                    SigortaPoliceUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Degerlendirme = table.Column<short>(type: "smallint", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tedarikciler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Tedarikciler_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Tesisler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    TesisAdi = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    TesisTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Kapasite = table.Column<int>(type: "int", nullable: true),
                    AlanM2 = table.Column<decimal>(type: "decimal(10,2)", nullable: true),
                    GunlukAcilisSaati = table.Column<TimeSpan>(type: "time", nullable: true),
                    GunlukKapanisSaati = table.Column<TimeSpan>(type: "time", nullable: true),
                    GunlukUcret = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    RezervasyonGerekliMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: true),
                    MinimumYas = table.Column<short>(type: "smallint", nullable: true),
                    Kurallar = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tesisler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Tesisler_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "UyelikPaketleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    PaketAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    SureAy = table.Column<short>(type: "smallint", nullable: false),
                    Fiyat = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Tesisler = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    ZiyaretciSayisi = table.Column<short>(type: "smallint", nullable: false),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UyelikPaketleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_UyelikPaketleri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "YardimMasasiMakaleleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: true),
                    Kategori = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Baslik = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IcerikHtml = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    GoruntulenmeSayisi = table.Column<int>(type: "int", nullable: false),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_YardimMasasiMakaleleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_YardimMasasiMakaleleri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "YedekParcaKategorileri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KategoriAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    UstId = table.Column<int>(type: "int", nullable: true),
                    UstKategoriId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_YedekParcaKategorileri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_YedekParcaKategorileri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_YedekParcaKategorileri_YedekParcaKategorileri_UstKategoriId",
                        column: x => x.UstKategoriId,
                        principalTable: "YedekParcaKategorileri",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "YevmiyeFisleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    FisNo = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    FisTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    ReferansTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    ReferansId = table.Column<int>(type: "int", nullable: true),
                    ToplamBorc = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ToplamAlacak = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    KaydedenKullaniciId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_YevmiyeFisleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_YevmiyeFisleri_Kullanicilar_KaydedenKullaniciId",
                        column: x => x.KaydedenKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_YevmiyeFisleri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "YonetimKuruluToplantilari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    ToplantiTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Konum = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Gundem = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    NisapKarsilandiMi = table.Column<bool>(type: "bit", nullable: false),
                    TutanakUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_YonetimKuruluToplantilari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_YonetimKuruluToplantilari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "ZiyaretciKaraListeleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KimlikNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Plaka = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TamAd = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Sebep = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    EkleyenKullaniciId = table.Column<int>(type: "int", nullable: false),
                    GecerlilikTarihi = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ZiyaretciKaraListeleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ZiyaretciKaraListeleri_Kullanicilar_EkleyenKullaniciId",
                        column: x => x.EkleyenKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ZiyaretciKaraListeleri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "GecikmeFaizKurallari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    AidatKategoriId = table.Column<int>(type: "int", nullable: true),
                    GunlukOranYuzde = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    HosgöruGunleri = table.Column<int>(type: "int", nullable: false),
                    BileşikFaizMi = table.Column<bool>(type: "bit", nullable: false),
                    YururluktenDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    YururlugeDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GecikmeFaizKurallari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_GecikmeFaizKurallari_AidatKategorileri_AidatKategoriId",
                        column: x => x.AidatKategoriId,
                        principalTable: "AidatKategorileri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_GecikmeFaizKurallari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "AnketGeriBildirimleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AnketId = table.Column<int>(type: "int", nullable: false),
                    KullaniciId = table.Column<int>(type: "int", nullable: false),
                    GeriBildirimNotu = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DuyguSkoru = table.Column<decimal>(type: "decimal(18,2)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AnketGeriBildirimleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AnketGeriBildirimleri_Anketler_AnketId",
                        column: x => x.AnketId,
                        principalTable: "Anketler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_AnketGeriBildirimleri_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "AnketSorulari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AnketId = table.Column<int>(type: "int", nullable: false),
                    SoruMetni = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SoruTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Secenekler = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SiraNo = table.Column<short>(type: "smallint", nullable: false),
                    ZorunluMu = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AnketSorulari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AnketSorulari_Anketler_AnketId",
                        column: x => x.AnketId,
                        principalTable: "Anketler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "EntegrasyonLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApiAnahtarId = table.Column<int>(type: "int", nullable: true),
                    EntegrasyonAd = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IstekPayload = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CevapPayload = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    StatusCode = table.Column<int>(type: "int", nullable: true),
                    IslemZamani = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EntegrasyonLoglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_EntegrasyonLoglari_ApiAnahtarlari_ApiAnahtarId",
                        column: x => x.ApiAnahtarId,
                        principalTable: "ApiAnahtarlari",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "BankaIslemleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BankaHesapId = table.Column<int>(type: "int", nullable: false),
                    IslemTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    IslemTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Tutar = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    ReferansNumarasi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    KarsiHesapIban = table.Column<string>(type: "nvarchar(34)", maxLength: 34, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BankaIslemleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BankaIslemleri_BankaHesaplari_BankaHesapId",
                        column: x => x.BankaHesapId,
                        principalTable: "BankaHesaplari",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "BildirimLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    SablonId = table.Column<int>(type: "int", nullable: true),
                    Kanal = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    AliciKullaniciId = table.Column<int>(type: "int", nullable: true),
                    AliciSakinId = table.Column<int>(type: "int", nullable: true),
                    AliciAdres = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Konu = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Govde = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    GonderilmeZamani = table.Column<DateTime>(type: "datetime2", nullable: true),
                    BasarisizlikSebebi = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BildirimLoglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BildirimLoglari_BildirimSablonlari_SablonId",
                        column: x => x.SablonId,
                        principalTable: "BildirimSablonlari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BildirimLoglari_Kullanicilar_AliciKullaniciId",
                        column: x => x.AliciKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BildirimLoglari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Personeller",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    KullaniciId = table.Column<int>(type: "int", nullable: false),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    DepartmanId = table.Column<int>(type: "int", nullable: true),
                    PersonelNumarasi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Unvan = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Departman = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    IstihdamTipi = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: false, defaultValue: "tam_zamanli"),
                    IseBaslamaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    AyrilmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Maas = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    MaasParaBirimi = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: true),
                    TCKimlikNo = table.Column<string>(type: "nvarchar(11)", maxLength: 11, nullable: true),
                    IBAN = table.Column<string>(type: "nvarchar(34)", maxLength: 34, nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Personeller", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Personeller_Departmanlar_DepartmanId",
                        column: x => x.DepartmanId,
                        principalTable: "Departmanlar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Personeller_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Personeller_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Vardiyalar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    DepartmanId = table.Column<int>(type: "int", nullable: false),
                    VardiyaTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    VardiyaSaatleri = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    BaslangicSaati = table.Column<TimeSpan>(type: "time", nullable: true),
                    BitisSaati = table.Column<TimeSpan>(type: "time", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Vardiyalar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Vardiyalar_Departmanlar_DepartmanId",
                        column: x => x.DepartmanId,
                        principalTable: "Departmanlar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "DevriyeLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    RotaId = table.Column<int>(type: "int", nullable: true),
                    PersonelId = table.Column<int>(type: "int", nullable: false),
                    BaslangicZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BitisZamani = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false, defaultValue: "devam_ediyor"),
                    Notlar = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DevriyeLoglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_DevriyeLoglari_DevriyeRotalari_RotaId",
                        column: x => x.RotaId,
                        principalTable: "DevriyeRotalari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_DevriyeLoglari_Kullanicilar_PersonelId",
                        column: x => x.PersonelId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_DevriyeLoglari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "DuyuruOkumaKayitlari",
                columns: table => new
                {
                    DuyuruId = table.Column<int>(type: "int", nullable: false),
                    KullaniciId = table.Column<int>(type: "int", nullable: false),
                    OkumaZamani = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DuyuruOkumaKayitlari", x => new { x.DuyuruId, x.KullaniciId });
                    table.ForeignKey(
                        name: "FK_DuyuruOkumaKayitlari_Duyurular_DuyuruId",
                        column: x => x.DuyuruId,
                        principalTable: "Duyurular",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_DuyuruOkumaKayitlari_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Bloklar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    EtapId = table.Column<int>(type: "int", nullable: true),
                    BlokKodu = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    BlokAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    KatSayisi = table.Column<short>(type: "smallint", nullable: false),
                    ZeminAltKat = table.Column<short>(type: "smallint", nullable: false, defaultValue: (short)0),
                    AsansorSayisi = table.Column<short>(type: "smallint", nullable: false),
                    InsaatYili = table.Column<short>(type: "smallint", nullable: true),
                    OtoparkiVar = table.Column<bool>(type: "bit", nullable: false, defaultValue: false),
                    Notlar = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Bloklar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Bloklar_Etaplar_EtapId",
                        column: x => x.EtapId,
                        principalTable: "Etaplar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Bloklar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "ToplantiKararlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ToplantiId = table.Column<int>(type: "int", nullable: false),
                    KararNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Baslik = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OyVerenler = table.Column<int>(type: "int", nullable: true),
                    KarsiOyVerenler = table.Column<int>(type: "int", nullable: true),
                    CekimserOyVerenler = table.Column<int>(type: "int", nullable: true),
                    KabulEdildiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ToplantiKararlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ToplantiKararlari_GenelToplantilar_ToplantiId",
                        column: x => x.ToplantiId,
                        principalTable: "GenelToplantilar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "KasaIslemleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    KasaSandikId = table.Column<int>(type: "int", nullable: false),
                    IslemTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    IslemTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Tutar = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    YapanKullaniciId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KasaIslemleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_KasaIslemleri_KasaSandiklari_KasaSandikId",
                        column: x => x.KasaSandikId,
                        principalTable: "KasaSandiklari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_KasaIslemleri_Kullanicilar_YapanKullaniciId",
                        column: x => x.YapanKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "ButcePlanlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    MaliYilId = table.Column<int>(type: "int", nullable: false),
                    GiderKategoriId = table.Column<int>(type: "int", nullable: true),
                    HesapId = table.Column<int>(type: "int", nullable: true),
                    PlanlananTutar = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    GerceklesenTutar = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    AylikButceTutarlari = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ButcePlanlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ButcePlanlari_GiderKategorileri_GiderKategoriId",
                        column: x => x.GiderKategoriId,
                        principalTable: "GiderKategorileri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ButcePlanlari_HesapPlanlari_HesapId",
                        column: x => x.HesapId,
                        principalTable: "HesapPlanlari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ButcePlanlari_MaliYillar_MaliYilId",
                        column: x => x.MaliYilId,
                        principalTable: "MaliYillar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ButcePlanlari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "OylamaSecenekleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    OylamamId = table.Column<int>(type: "int", nullable: false),
                    SecenekMetni = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    GosterimSira = table.Column<int>(type: "int", nullable: false),
                    OylamaId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OylamaSecenekleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OylamaSecenekleri_OylamaSistemleri_OylamaId",
                        column: x => x.OylamaId,
                        principalTable: "OylamaSistemleri",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "EtkinlikKatilimcilar",
                columns: table => new
                {
                    EtkinlikId = table.Column<int>(type: "int", nullable: false),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    KayitTarihi = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EtkinlikKatilimcilar", x => new { x.EtkinlikId, x.SakinId });
                    table.ForeignKey(
                        name: "FK_EtkinlikKatilimcilar_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_EtkinlikKatilimcilar_SosyalEtkinlikler_EtkinlikId",
                        column: x => x.EtkinlikId,
                        principalTable: "SosyalEtkinlikler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Faturalar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    TedarikciId = table.Column<int>(type: "int", nullable: true),
                    FaturaNo = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FaturaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    SonOdemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    GiderKategoriId = table.Column<int>(type: "int", nullable: true),
                    AraToplam = table.Column<decimal>(type: "decimal(12,2)", nullable: false),
                    VergiTutari = table.Column<decimal>(type: "decimal(12,2)", nullable: false),
                    GenelToplam = table.Column<decimal>(type: "decimal(12,2)", nullable: false),
                    ParaBirimi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    OdemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    OnaylayanKullaniciId = table.Column<int>(type: "int", nullable: true),
                    DosyaUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Faturalar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Faturalar_GiderKategorileri_GiderKategoriId",
                        column: x => x.GiderKategoriId,
                        principalTable: "GiderKategorileri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Faturalar_Kullanicilar_OnaylayanKullaniciId",
                        column: x => x.OnaylayanKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Faturalar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Faturalar_Tedarikciler_TedarikciId",
                        column: x => x.TedarikciId,
                        principalTable: "Tedarikciler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "SarfMalzemeler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    MalzemeAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Birim = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    MevcutStok = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MinimumStok = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    BirimFiyat = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    DepolamaKonumu = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TedarikciId = table.Column<int>(type: "int", nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SarfMalzemeler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SarfMalzemeler_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_SarfMalzemeler_Tedarikciler_TedarikciId",
                        column: x => x.TedarikciId,
                        principalTable: "Tedarikciler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "TedarikciSozlesmeleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TedarikciId = table.Column<int>(type: "int", nullable: false),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    SozlesmeTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    AylikUcret = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    SozlesmeDosyaUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    BaslangicTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BitisTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    YenilemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TedarikciSozlesmeleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TedarikciSozlesmeleri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_TedarikciSozlesmeleri_Tedarikciler_TedarikciId",
                        column: x => x.TedarikciId,
                        principalTable: "Tedarikciler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "EkipmanKataloglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    TesisId = table.Column<int>(type: "int", nullable: true),
                    EkipmanAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    GunlukKiralamaUcreti = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MevcutAdet = table.Column<int>(type: "int", nullable: false),
                    GerekliDepozito = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EkipmanKataloglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_EkipmanKataloglari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_EkipmanKataloglari_Tesisler_TesisId",
                        column: x => x.TesisId,
                        principalTable: "Tesisler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "YedekParcalar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KategoriId = table.Column<int>(type: "int", nullable: true),
                    ParcaAdi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SKU = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OlcuBirimi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    EldekiMiktar = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MinimumStok = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    BirimFiyat = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    Konum = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TedarikciId = table.Column<int>(type: "int", nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_YedekParcalar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_YedekParcalar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_YedekParcalar_Tedarikciler_TedarikciId",
                        column: x => x.TedarikciId,
                        principalTable: "Tedarikciler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_YedekParcalar_YedekParcaKategorileri_KategoriId",
                        column: x => x.KategoriId,
                        principalTable: "YedekParcaKategorileri",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "YevmiyeSatirlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    YevmiyeFisId = table.Column<int>(type: "int", nullable: false),
                    HesapId = table.Column<int>(type: "int", nullable: false),
                    Borc = table.Column<decimal>(type: "decimal(18,2)", nullable: false, defaultValue: 0m),
                    Alacak = table.Column<decimal>(type: "decimal(18,2)", nullable: false, defaultValue: 0m),
                    Aciklama = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_YevmiyeSatirlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_YevmiyeSatirlari_HesapPlanlari_HesapId",
                        column: x => x.HesapId,
                        principalTable: "HesapPlanlari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_YevmiyeSatirlari_YevmiyeFisleri_YevmiyeFisId",
                        column: x => x.YevmiyeFisId,
                        principalTable: "YevmiyeFisleri",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "YonetimKuruluKararlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ToplantiId = table.Column<int>(type: "int", nullable: false),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KararNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Baslik = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    OyVerenler = table.Column<short>(type: "smallint", nullable: false),
                    KarsiOyVerenler = table.Column<short>(type: "smallint", nullable: false),
                    UygulamaTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DosyaUrl = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_YonetimKuruluKararlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_YonetimKuruluKararlari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_YonetimKuruluKararlari_YonetimKuruluToplantilari_ToplantiId",
                        column: x => x.ToplantiId,
                        principalTable: "YonetimKuruluToplantilari",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "IzinTalepleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    PersonelId = table.Column<int>(type: "int", nullable: false),
                    IzinTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    BaslangicTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BitisTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Durum = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false, defaultValue: "beklemede"),
                    OnaylayanKullaniciId = table.Column<int>(type: "int", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IzinTalepleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_IzinTalepleri_Kullanicilar_OnaylayanKullaniciId",
                        column: x => x.OnaylayanKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_IzinTalepleri_Personeller_PersonelId",
                        column: x => x.PersonelId,
                        principalTable: "Personeller",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "VardiyaDevirLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    PersonelId = table.Column<int>(type: "int", nullable: false),
                    CikanPersonelId = table.Column<int>(type: "int", nullable: false),
                    VardiyaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Notlar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OlaySayisi = table.Column<int>(type: "int", nullable: true),
                    YoniciBilgilendirildiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_VardiyaDevirLoglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_VardiyaDevirLoglari_Personeller_CikanPersonelId",
                        column: x => x.CikanPersonelId,
                        principalTable: "Personeller",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_VardiyaDevirLoglari_Personeller_PersonelId",
                        column: x => x.PersonelId,
                        principalTable: "Personeller",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "PersonelProgramlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    PersonelId = table.Column<int>(type: "int", nullable: false),
                    ProgramTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    VardiyaId = table.Column<int>(type: "int", nullable: true),
                    MesaiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PersonelProgramlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PersonelProgramlari_Personeller_PersonelId",
                        column: x => x.PersonelId,
                        principalTable: "Personeller",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_PersonelProgramlari_Vardiyalar_VardiyaId",
                        column: x => x.VardiyaId,
                        principalTable: "Vardiyalar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "YoklamaKayitlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    PersonelId = table.Column<int>(type: "int", nullable: false),
                    VardiyaId = table.Column<int>(type: "int", nullable: true),
                    KayitZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    YonTipi = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_YoklamaKayitlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_YoklamaKayitlari_Personeller_PersonelId",
                        column: x => x.PersonelId,
                        principalTable: "Personeller",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_YoklamaKayitlari_Vardiyalar_VardiyaId",
                        column: x => x.VardiyaId,
                        principalTable: "Vardiyalar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Birimler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BlokId = table.Column<int>(type: "int", nullable: false),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    BirimTipiId = table.Column<int>(type: "int", nullable: false),
                    BirimNo = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Kat = table.Column<short>(type: "smallint", nullable: true),
                    BrutAlanM2 = table.Column<decimal>(type: "decimal(10,2)", nullable: true),
                    NetAlanM2 = table.Column<decimal>(type: "decimal(10,2)", nullable: true),
                    OdaSayisi = table.Column<int>(type: "int", nullable: true),
                    ArsaPayiOrani = table.Column<decimal>(type: "decimal(5,2)", nullable: true),
                    ArsaPayi = table.Column<decimal>(type: "decimal(15,2)", nullable: true),
                    TapuNumarasi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    KadastralParsel = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    MeskenDurumu = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Yon = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false, defaultValue: "dolu"),
                    Notlar = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Birimler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Birimler_BirimTipleri_BirimTipiId",
                        column: x => x.BirimTipiId,
                        principalTable: "BirimTipleri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Birimler_Bloklar_BlokId",
                        column: x => x.BlokId,
                        principalTable: "Bloklar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Birimler_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "KatPlanlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BlokId = table.Column<int>(type: "int", nullable: false),
                    KatNumarasi = table.Column<int>(type: "int", nullable: true),
                    ResimUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KatPlanlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_KatPlanlari_Bloklar_BlokId",
                        column: x => x.BlokId,
                        principalTable: "Bloklar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "OrtakAlanlar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    BlokId = table.Column<int>(type: "int", nullable: true),
                    EtapId = table.Column<int>(type: "int", nullable: true),
                    AlanAdi = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    AlanTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    AlanM2 = table.Column<decimal>(type: "decimal(10,2)", nullable: true),
                    Kat = table.Column<short>(type: "smallint", nullable: true),
                    Kapasite = table.Column<int>(type: "int", nullable: true),
                    BakimAraligiGun = table.Column<int>(type: "int", nullable: true),
                    TeknikOzellikler = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OrtakAlanlar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OrtakAlanlar_Bloklar_BlokId",
                        column: x => x.BlokId,
                        principalTable: "Bloklar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_OrtakAlanlar_Etaplar_EtapId",
                        column: x => x.EtapId,
                        principalTable: "Etaplar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_OrtakAlanlar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "FaturaOdemeleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    FaturaId = table.Column<int>(type: "int", nullable: false),
                    BankaHesapId = table.Column<int>(type: "int", nullable: true),
                    KasaSandikId = table.Column<int>(type: "int", nullable: true),
                    OdemeTutari = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    OdemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ReferansNumarasi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    KaydedenKullaniciId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_FaturaOdemeleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_FaturaOdemeleri_BankaHesaplari_BankaHesapId",
                        column: x => x.BankaHesapId,
                        principalTable: "BankaHesaplari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_FaturaOdemeleri_Faturalar_FaturaId",
                        column: x => x.FaturaId,
                        principalTable: "Faturalar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_FaturaOdemeleri_KasaSandiklari_KasaSandikId",
                        column: x => x.KasaSandikId,
                        principalTable: "KasaSandiklari",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Giderler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    GiderKategoriId = table.Column<int>(type: "int", nullable: false),
                    TedarikciId = table.Column<int>(type: "int", nullable: true),
                    FaturaId = table.Column<int>(type: "int", nullable: true),
                    Aciklama = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Tutar = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ParaBirimi = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false, defaultValue: "TRY"),
                    GiderTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    OnaylayanKullaniciId = table.Column<int>(type: "int", nullable: true),
                    DosyaUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Giderler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Giderler_Faturalar_FaturaId",
                        column: x => x.FaturaId,
                        principalTable: "Faturalar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Giderler_GiderKategorileri_GiderKategoriId",
                        column: x => x.GiderKategoriId,
                        principalTable: "GiderKategorileri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Giderler_Kullanicilar_OnaylayanKullaniciId",
                        column: x => x.OnaylayanKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Giderler_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Giderler_Tedarikciler_TedarikciId",
                        column: x => x.TedarikciId,
                        principalTable: "Tedarikciler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "AidatTahakkuklari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    AidatKategoriId = table.Column<int>(type: "int", nullable: false),
                    MaliYilId = table.Column<int>(type: "int", nullable: false),
                    DonemAy = table.Column<short>(type: "smallint", nullable: false),
                    DonemYil = table.Column<short>(type: "smallint", nullable: false),
                    Tutar = table.Column<decimal>(type: "decimal(12,2)", nullable: false),
                    ParaBirimi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SonOdemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    OdenenTutar = table.Column<decimal>(type: "decimal(12,2)", nullable: false),
                    BorcHesapId = table.Column<int>(type: "int", nullable: true),
                    AlacakHesapId = table.Column<int>(type: "int", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AidatTahakkuklari", x => x.Id);
                    table.CheckConstraint("CK_AidatTahakkuk_DonemAy", "DonemAy >= 1 AND DonemAy <= 12");
                    table.ForeignKey(
                        name: "FK_AidatTahakkuklari_AidatKategorileri_AidatKategoriId",
                        column: x => x.AidatKategoriId,
                        principalTable: "AidatKategorileri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_AidatTahakkuklari_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_AidatTahakkuklari_MaliYillar_MaliYilId",
                        column: x => x.MaliYilId,
                        principalTable: "MaliYillar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_AidatTahakkuklari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "AnahtarLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    AnahtarTipi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TeslimEden = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TeslimAlanPersonelId = table.Column<int>(type: "int", nullable: true),
                    AlinmaZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    IadeZamani = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Amac = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AnahtarLoglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AnahtarLoglari_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "AnketCevaplari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AnketId = table.Column<int>(type: "int", nullable: false),
                    SoruId = table.Column<int>(type: "int", nullable: false),
                    SakinId = table.Column<int>(type: "int", nullable: true),
                    BirimId = table.Column<int>(type: "int", nullable: true),
                    CevapMetni = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CevapSecenekleri = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GonderilmeZamani = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AnketCevaplari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AnketCevaplari_AnketSorulari_SoruId",
                        column: x => x.SoruId,
                        principalTable: "AnketSorulari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_AnketCevaplari_Anketler_AnketId",
                        column: x => x.AnketId,
                        principalTable: "Anketler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_AnketCevaplari_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_AnketCevaplari_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "BorcTakipleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    TakipTipi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TakipTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Sonuc = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SonrakiIslem = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SonrakiIslemTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    AtananKullaniciId = table.Column<int>(type: "int", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BorcTakipleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BorcTakipleri_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BorcTakipleri_Kullanicilar_AtananKullaniciId",
                        column: x => x.AtananKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BorcTakipleri_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BorcTakipleri_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Depolar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    BlokId = table.Column<int>(type: "int", nullable: true),
                    DepoNo = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Kat = table.Column<short>(type: "smallint", nullable: true),
                    AlanM2 = table.Column<decimal>(type: "decimal(10,2)", nullable: true),
                    AtanmisBirimId = table.Column<int>(type: "int", nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Depolar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Depolar_Birimler_AtanmisBirimId",
                        column: x => x.AtanmisBirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Depolar_Bloklar_BlokId",
                        column: x => x.BlokId,
                        principalTable: "Bloklar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Depolar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "EvcilHayvanlar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    HayvanAdi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Tur = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Cins = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    CipNumarasi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    AsiTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    FotoUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EvcilHayvanlar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_EvcilHayvanlar_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_EvcilHayvanlar_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "HukukiIhtarlar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    AvukatId = table.Column<int>(type: "int", nullable: true),
                    IhtarTipi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    GondermeTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BorcTutari = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DosyaUrl = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HukukiIhtarlar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_HukukiIhtarlar_Avukatlar_AvukatId",
                        column: x => x.AvukatId,
                        principalTable: "Avukatlar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_HukukiIhtarlar_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_HukukiIhtarlar_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_HukukiIhtarlar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "HukukiTakipler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    ToplamBorc = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    AvukatId = table.Column<int>(type: "int", nullable: true),
                    DavaDosyaNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Notlar = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HukukiTakipler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_HukukiTakipler_Avukatlar_AvukatId",
                        column: x => x.AvukatId,
                        principalTable: "Avukatlar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_HukukiTakipler_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_HukukiTakipler_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "IcraDosyalari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    AvukatId = table.Column<int>(type: "int", nullable: true),
                    DavaNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    MahkemeAdi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AcilmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    BorcTutari = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    FaizTutari = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ToplamTalep = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    KapanmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IcraDosyalari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_IcraDosyalari_Avukatlar_AvukatId",
                        column: x => x.AvukatId,
                        principalTable: "Avukatlar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_IcraDosyalari_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_IcraDosyalari_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_IcraDosyalari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "KargoTeslimatlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    KargoSirketi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TakipNumarasi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AliciAd = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AlanPersonelId = table.Column<int>(type: "int", nullable: true),
                    AlinmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DepolamaKonumu = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    BildirimGonderildiMi = table.Column<bool>(type: "bit", nullable: false),
                    SakineTeslimTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KargoTeslimatlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_KargoTeslimatlari_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Kiralamalar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    KiraciId = table.Column<int>(type: "int", nullable: false),
                    SahipId = table.Column<int>(type: "int", nullable: false),
                    SozlesmeBaslangicTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    SozlesmeBitisTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Aidat = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Depozito = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    SozlesmeDosyaUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Kiralamalar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Kiralamalar_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Kiralamalar_Sakinler_KiraciId",
                        column: x => x.KiraciId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Kiralamalar_Sakinler_SahipId",
                        column: x => x.SahipId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Mesajlar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    GonderenId = table.Column<int>(type: "int", nullable: false),
                    AliciId = table.Column<int>(type: "int", nullable: true),
                    BirimId = table.Column<int>(type: "int", nullable: true),
                    Konu = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    MesajGovde = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    UstMesajId = table.Column<int>(type: "int", nullable: true),
                    OkunduMu = table.Column<bool>(type: "bit", nullable: false, defaultValue: false),
                    GonderimZamani = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Mesajlar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Mesajlar_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Mesajlar_Kullanicilar_AliciId",
                        column: x => x.AliciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Mesajlar_Kullanicilar_GonderenId",
                        column: x => x.GonderenId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Mesajlar_Mesajlar_UstMesajId",
                        column: x => x.UstMesajId,
                        principalTable: "Mesajlar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "MulkIyeleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    MulkiyetPayi = table.Column<decimal>(type: "decimal(5,4)", nullable: false, defaultValue: 1.0m),
                    TapuTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    TapuNumarasi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    AnaSahibiMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: false),
                    KimdenAlindi = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MulkIyeleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MulkIyeleri_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_MulkIyeleri_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "OtoparkAlanlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    BlokId = table.Column<int>(type: "int", nullable: true),
                    ParkNo = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Kat = table.Column<short>(type: "smallint", nullable: true),
                    ParkTipi = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false, defaultValue: "acik"),
                    ElektrikliSarjVar = table.Column<bool>(type: "bit", nullable: false, defaultValue: false),
                    AtanmisBirimId = table.Column<int>(type: "int", nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OtoparkAlanlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OtoparkAlanlari_Birimler_AtanmisBirimId",
                        column: x => x.AtanmisBirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_OtoparkAlanlari_Bloklar_BlokId",
                        column: x => x.BlokId,
                        principalTable: "Bloklar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_OtoparkAlanlari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Oylar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    OylamamId = table.Column<int>(type: "int", nullable: false),
                    SecenekId = table.Column<int>(type: "int", nullable: false),
                    KullaniciId = table.Column<int>(type: "int", nullable: true),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    OyZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    OylamaSistemId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Oylar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Oylar_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Oylar_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Oylar_OylamaSecenekleri_SecenekId",
                        column: x => x.SecenekId,
                        principalTable: "OylamaSecenekleri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Oylar_OylamaSistemleri_OylamaSistemId",
                        column: x => x.OylamaSistemId,
                        principalTable: "OylamaSistemleri",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "TasinmaKayitlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    OlayTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    OlayTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Sebep = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    KaydedenKullaniciId = table.Column<int>(type: "int", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TasinmaKayitlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TasinmaKayitlari_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_TasinmaKayitlari_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "ZiyaretciKayitlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KapiId = table.Column<int>(type: "int", nullable: true),
                    EvSahibiBirimId = table.Column<int>(type: "int", nullable: true),
                    EvSahibiSakinId = table.Column<int>(type: "int", nullable: true),
                    ZiyaretciAd = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    ZiyaretciTCKimlik = table.Column<string>(type: "nvarchar(11)", maxLength: 11, nullable: true),
                    ZiyaretciTelefon = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    AracPlaka = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    ZiyaretAmaci = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    GirisZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CikisZamani = table.Column<DateTime>(type: "datetime2", nullable: true),
                    GuvenlikPersonelId = table.Column<int>(type: "int", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ZiyaretciKayitlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ZiyaretciKayitlari_Birimler_EvSahibiBirimId",
                        column: x => x.EvSahibiBirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ZiyaretciKayitlari_GirisKapilari_KapiId",
                        column: x => x.KapiId,
                        principalTable: "GirisKapilari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ZiyaretciKayitlari_Sakinler_EvSahibiSakinId",
                        column: x => x.EvSahibiSakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ZiyaretciKayitlari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "BakimTalepler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    BirimId = table.Column<int>(type: "int", nullable: true),
                    OrtakAlanId = table.Column<int>(type: "int", nullable: true),
                    KategoriId = table.Column<int>(type: "int", nullable: false),
                    BildirenSakinId = table.Column<int>(type: "int", nullable: true),
                    BildirenPersonelId = table.Column<int>(type: "int", nullable: true),
                    TalepNo = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Baslik = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Aciklama = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FotoUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Oncelik = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false, defaultValue: "orta"),
                    Durum = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false, defaultValue: "acik"),
                    AtananPersonelId = table.Column<int>(type: "int", nullable: true),
                    TedarikciId = table.Column<int>(type: "int", nullable: true),
                    AcilmaZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CozumZamani = table.Column<DateTime>(type: "datetime2", nullable: true),
                    KapanmaZamani = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CozumNotlari = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    Maliyet = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BakimTalepler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BakimTalepler_BakimKategorileri_KategoriId",
                        column: x => x.KategoriId,
                        principalTable: "BakimKategorileri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BakimTalepler_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BakimTalepler_OrtakAlanlar_OrtakAlanId",
                        column: x => x.OrtakAlanId,
                        principalTable: "OrtakAlanlar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BakimTalepler_Sakinler_BildirenSakinId",
                        column: x => x.BildirenSakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BakimTalepler_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BakimTalepler_Tedarikciler_TedarikciId",
                        column: x => x.TedarikciId,
                        principalTable: "Tedarikciler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Demirbaslar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    OrtakAlanId = table.Column<int>(type: "int", nullable: true),
                    DemirbasAdi = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Kategori = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    SeriNumarasi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Marka = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Model = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    SatinAlmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SatinAlmaFiyati = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    GarantiBitisTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    MevcutKonum = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    AmortismanOrani = table.Column<decimal>(type: "decimal(5,2)", nullable: true),
                    DefterDegeri = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Demirbaslar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Demirbaslar_OrtakAlanlar_OrtakAlanId",
                        column: x => x.OrtakAlanId,
                        principalTable: "OrtakAlanlar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Demirbaslar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "EnerjiSayaclari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BirimId = table.Column<int>(type: "int", nullable: true),
                    OrtakAlanId = table.Column<int>(type: "int", nullable: true),
                    SayacTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    SayacSeriNo = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    SonOkumaTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SonOkumaDegeri = table.Column<decimal>(type: "decimal(18,4)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EnerjiSayaclari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_EnerjiSayaclari_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_EnerjiSayaclari_OrtakAlanlar_OrtakAlanId",
                        column: x => x.OrtakAlanId,
                        principalTable: "OrtakAlanlar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "IOTCihazlar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    OrtakAlanId = table.Column<int>(type: "int", nullable: false),
                    CihazTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    CihazMarkasi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    MacAdres = table.Column<string>(type: "nvarchar(17)", maxLength: 17, nullable: false),
                    IpAdresi = table.Column<string>(type: "nvarchar(15)", maxLength: 15, nullable: true),
                    FirmwareVersiyonu = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    SonHeartbeat = table.Column<DateTime>(type: "datetime2", nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IOTCihazlar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_IOTCihazlar_OrtakAlanlar_OrtakAlanId",
                        column: x => x.OrtakAlanId,
                        principalTable: "OrtakAlanlar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "GiderDagitimlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    GiderId = table.Column<int>(type: "int", nullable: false),
                    BirimId = table.Column<int>(type: "int", nullable: false),
                    DagitimOrani = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    DagitimTutari = table.Column<decimal>(type: "decimal(18,2)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GiderDagitimlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_GiderDagitimlari_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_GiderDagitimlari_Giderler_GiderId",
                        column: x => x.GiderId,
                        principalTable: "Giderler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "GecikmeFaizTahakkuklari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TahakkukId = table.Column<int>(type: "int", nullable: false),
                    KuralId = table.Column<int>(type: "int", nullable: false),
                    HesaplamaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GecikmeGunSayisi = table.Column<int>(type: "int", nullable: false),
                    AnaTutar = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    GecikmeFaizTutari = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    AffedildiMi = table.Column<bool>(type: "bit", nullable: false),
                    AffedenKullaniciId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GecikmeFaizTahakkuklari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_GecikmeFaizTahakkuklari_AidatTahakkuklari_TahakkukId",
                        column: x => x.TahakkukId,
                        principalTable: "AidatTahakkuklari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_GecikmeFaizTahakkuklari_GecikmeFaizKurallari_KuralId",
                        column: x => x.KuralId,
                        principalTable: "GecikmeFaizKurallari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_GecikmeFaizTahakkuklari_Kullanicilar_AffedenKullaniciId",
                        column: x => x.AffedenKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Odemeler",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    BirimId = table.Column<int>(type: "int", nullable: true),
                    SakinId = table.Column<int>(type: "int", nullable: true),
                    TahakkukId = table.Column<int>(type: "int", nullable: true),
                    OdemeYontemiId = table.Column<int>(type: "int", nullable: false),
                    BankaHesapId = table.Column<int>(type: "int", nullable: true),
                    KasaSandikId = table.Column<int>(type: "int", nullable: true),
                    Tutar = table.Column<decimal>(type: "decimal(12,2)", nullable: false),
                    ParaBirimi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    OdemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ReferansNumarasi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    MakbuzNo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    MakbuzDosyaUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    KaydedenKullaniciId = table.Column<int>(type: "int", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Odemeler", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Odemeler_AidatTahakkuklari_TahakkukId",
                        column: x => x.TahakkukId,
                        principalTable: "AidatTahakkuklari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Odemeler_BankaHesaplari_BankaHesapId",
                        column: x => x.BankaHesapId,
                        principalTable: "BankaHesaplari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Odemeler_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Odemeler_KasaSandiklari_KasaSandikId",
                        column: x => x.KasaSandikId,
                        principalTable: "KasaSandiklari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Odemeler_OdemeYontemleri_OdemeYontemiId",
                        column: x => x.OdemeYontemiId,
                        principalTable: "OdemeYontemleri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Odemeler_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Odemeler_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Araclar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    BirimId = table.Column<int>(type: "int", nullable: true),
                    Plaka = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Marka = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Model = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Yil = table.Column<short>(type: "smallint", nullable: true),
                    Renk = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    AracTipi = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false, defaultValue: "araba"),
                    RfidEtiket = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    HgsEtiket = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    AtanmisParkId = table.Column<int>(type: "int", nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Araclar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Araclar_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Araclar_OtoparkAlanlari_AtanmisParkId",
                        column: x => x.AtanmisParkId,
                        principalTable: "OtoparkAlanlari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Araclar_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "IsEmirleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TalepId = table.Column<int>(type: "int", nullable: true),
                    AtananPersonelId = table.Column<int>(type: "int", nullable: true),
                    TedarikciId = table.Column<int>(type: "int", nullable: true),
                    Baslik = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    PlanlananBaslangic = table.Column<DateTime>(type: "datetime2", nullable: true),
                    PlanlananBitis = table.Column<DateTime>(type: "datetime2", nullable: true),
                    GerceklesenBitis = table.Column<DateTime>(type: "datetime2", nullable: true),
                    TahminiMaliyet = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    GerceklesenMaliyet = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    Durum = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false, defaultValue: "acik"),
                    UstIsEmriId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IsEmirleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_IsEmirleri_BakimTalepler_TalepId",
                        column: x => x.TalepId,
                        principalTable: "BakimTalepler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_IsEmirleri_IsEmirleri_UstIsEmriId",
                        column: x => x.UstIsEmriId,
                        principalTable: "IsEmirleri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_IsEmirleri_Tedarikciler_TedarikciId",
                        column: x => x.TedarikciId,
                        principalTable: "Tedarikciler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "TalepYorumlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TalepId = table.Column<int>(type: "int", nullable: false),
                    KullaniciId = table.Column<int>(type: "int", nullable: false),
                    Yorum = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: false),
                    EkDosyaUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    DahiliMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: false),
                    YorumZamani = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TalepYorumlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TalepYorumlari_BakimTalepler_TalepId",
                        column: x => x.TalepId,
                        principalTable: "BakimTalepler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_TalepYorumlari_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "YedekParcaIslemleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ParcaId = table.Column<int>(type: "int", nullable: false),
                    TalepId = table.Column<int>(type: "int", nullable: true),
                    IslemTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Miktar = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    BirimFiyat = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    IslemTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    YapanKullaniciId = table.Column<int>(type: "int", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_YedekParcaIslemleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_YedekParcaIslemleri_BakimTalepler_TalepId",
                        column: x => x.TalepId,
                        principalTable: "BakimTalepler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_YedekParcaIslemleri_Kullanicilar_YapanKullaniciId",
                        column: x => x.YapanKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_YedekParcaIslemleri_YedekParcalar_ParcaId",
                        column: x => x.ParcaId,
                        principalTable: "YedekParcalar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "BakimPlanlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    OrtakAlanId = table.Column<int>(type: "int", nullable: true),
                    DemirbasId = table.Column<int>(type: "int", nullable: true),
                    PlanAdi = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    EkipmanTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    FrekansTipi = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    FrekansAraligi = table.Column<short>(type: "smallint", nullable: false),
                    SonYapilmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    BirSonrakiTarih = table.Column<DateTime>(type: "datetime2", nullable: true),
                    AtananTedarikci = table.Column<int>(type: "int", nullable: true),
                    TahminiMaliyet = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    KontrolListesi = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false, defaultValue: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BakimPlanlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BakimPlanlari_Demirbaslar_DemirbasId",
                        column: x => x.DemirbasId,
                        principalTable: "Demirbaslar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BakimPlanlari_OrtakAlanlar_OrtakAlanId",
                        column: x => x.OrtakAlanId,
                        principalTable: "OrtakAlanlar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BakimPlanlari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BakimPlanlari_Tedarikciler_AtananTedarikci",
                        column: x => x.AtananTedarikci,
                        principalTable: "Tedarikciler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "CihazBakimLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    DemirbasId = table.Column<int>(type: "int", nullable: false),
                    BakimTipi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    YapilmaZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    TeknisyenAd = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CihazBakimLoglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CihazBakimLoglari_Demirbaslar_DemirbasId",
                        column: x => x.DemirbasId,
                        principalTable: "Demirbaslar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "SayacOkumlari",
                columns: table => new
                {
                    EnerjiSayacId = table.Column<int>(type: "int", nullable: false),
                    OkumaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    OkumaDegeri = table.Column<decimal>(type: "decimal(18,4)", nullable: false),
                    Tuketim = table.Column<decimal>(type: "decimal(18,4)", nullable: true),
                    FaturalananTutar = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    Id = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SayacOkumlari", x => new { x.EnerjiSayacId, x.OkumaTarihi });
                    table.ForeignKey(
                        name: "FK_SayacOkumlari_EnerjiSayaclari_EnerjiSayacId",
                        column: x => x.EnerjiSayacId,
                        principalTable: "EnerjiSayaclari",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "IOTCihazLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CihazId = table.Column<int>(type: "int", nullable: false),
                    IslemTipi = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EskiData = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    YeniData = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IslemZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    KullaniciId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IOTCihazLoglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_IOTCihazLoglari_IOTCihazlar_CihazId",
                        column: x => x.CihazId,
                        principalTable: "IOTCihazlar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_IOTCihazLoglari_Kullanicilar_KullaniciId",
                        column: x => x.KullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "IOTUyari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CihazId = table.Column<int>(type: "int", nullable: false),
                    UyariTipi = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    UyariDegeri = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CozumZamani = table.Column<DateTime>(type: "datetime2", nullable: true),
                    OtomatikIsEmriId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IOTUyari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_IOTUyari_IOTCihazlar_CihazId",
                        column: x => x.CihazId,
                        principalTable: "IOTCihazlar",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "EkipmanKiralamalar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    EkipmanId = table.Column<int>(type: "int", nullable: false),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    KiralamaBaslangic = table.Column<DateTime>(type: "datetime2", nullable: false),
                    KiralamaBitis = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GercekIadeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    OdenenUcret = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    OdenenDepozito = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    IadeEdilenDepozito = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    OdemeId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EkipmanKiralamalar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_EkipmanKiralamalar_EkipmanKataloglari_EkipmanId",
                        column: x => x.EkipmanId,
                        principalTable: "EkipmanKataloglari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_EkipmanKiralamalar_Odemeler_OdemeId",
                        column: x => x.OdemeId,
                        principalTable: "Odemeler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_EkipmanKiralamalar_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Rezervasyonlar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    TesisId = table.Column<int>(type: "int", nullable: false),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    BirimId = table.Column<int>(type: "int", nullable: true),
                    RezervasyonTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BaslangicSaati = table.Column<TimeSpan>(type: "time", nullable: false),
                    BitisSaati = table.Column<TimeSpan>(type: "time", nullable: false),
                    MisafirSayisi = table.Column<short>(type: "smallint", nullable: false),
                    Durum = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false, defaultValue: "onaylandi"),
                    UcretAlindi = table.Column<bool>(type: "bit", nullable: false),
                    OdemeId = table.Column<int>(type: "int", nullable: true),
                    IptalTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    IptalSebebi = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Notlar = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SilindiMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Rezervasyonlar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Rezervasyonlar_Birimler_BirimId",
                        column: x => x.BirimId,
                        principalTable: "Birimler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Rezervasyonlar_Odemeler_OdemeId",
                        column: x => x.OdemeId,
                        principalTable: "Odemeler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Rezervasyonlar_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Rezervasyonlar_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Rezervasyonlar_Tesisler_TesisId",
                        column: x => x.TesisId,
                        principalTable: "Tesisler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "TesisUyelikleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SakinId = table.Column<int>(type: "int", nullable: false),
                    PaketId = table.Column<int>(type: "int", nullable: false),
                    BaslangicTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BitisTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    OdemeId = table.Column<int>(type: "int", nullable: true),
                    AktifMi = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TesisUyelikleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TesisUyelikleri_Odemeler_OdemeId",
                        column: x => x.OdemeId,
                        principalTable: "Odemeler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_TesisUyelikleri_Sakinler_SakinId",
                        column: x => x.SakinId,
                        principalTable: "Sakinler",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_TesisUyelikleri_UyelikPaketleri_PaketId",
                        column: x => x.PaketId,
                        principalTable: "UyelikPaketleri",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "GirisKayitlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    KartId = table.Column<int>(type: "int", nullable: true),
                    AracId = table.Column<int>(type: "int", nullable: true),
                    KapiId = table.Column<int>(type: "int", nullable: true),
                    GirisNoktasi = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Yon = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    FotoUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    OlayZamani = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GirisKayitlari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_GirisKayitlari_Araclar_AracId",
                        column: x => x.AracId,
                        principalTable: "Araclar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_GirisKayitlari_ErisimKartlari_KartId",
                        column: x => x.KartId,
                        principalTable: "ErisimKartlari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_GirisKayitlari_GirisKapilari_KapiId",
                        column: x => x.KapiId,
                        principalTable: "GirisKapilari",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "PlakaTanimaOlaylari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SiteId = table.Column<int>(type: "int", nullable: false),
                    KapiId = table.Column<int>(type: "int", nullable: false),
                    Plaka = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    AracId = table.Column<int>(type: "int", nullable: true),
                    OlayTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    GuvenSkoru = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    ResimUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    OlayZamani = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PlakaTanimaOlaylari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PlakaTanimaOlaylari_Araclar_AracId",
                        column: x => x.AracId,
                        principalTable: "Araclar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_PlakaTanimaOlaylari_GirisKapilari_KapiId",
                        column: x => x.KapiId,
                        principalTable: "GirisKapilari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_PlakaTanimaOlaylari_Siteler_SiteId",
                        column: x => x.SiteId,
                        principalTable: "Siteler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "IsEmriParcalari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    IsEmriId = table.Column<int>(type: "int", nullable: false),
                    ParcaAdi = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Miktar = table.Column<decimal>(type: "decimal(10,2)", nullable: false),
                    BirimFiyat = table.Column<decimal>(type: "decimal(18,2)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IsEmriParcalari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_IsEmriParcalari_IsEmirleri_IsEmriId",
                        column: x => x.IsEmriId,
                        principalTable: "IsEmirleri",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "SarfMalzemeIslemleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MalzemeId = table.Column<int>(type: "int", nullable: false),
                    IslemTipi = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Miktar = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    BirimFiyat = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    ReferansIsEmriId = table.Column<int>(type: "int", nullable: true),
                    YapanKullaniciId = table.Column<int>(type: "int", nullable: true),
                    IslemTarihi = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SarfMalzemeIslemleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SarfMalzemeIslemleri_IsEmirleri_ReferansIsEmriId",
                        column: x => x.ReferansIsEmriId,
                        principalTable: "IsEmirleri",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_SarfMalzemeIslemleri_Kullanicilar_YapanKullaniciId",
                        column: x => x.YapanKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_SarfMalzemeIslemleri_SarfMalzemeler_MalzemeId",
                        column: x => x.MalzemeId,
                        principalTable: "SarfMalzemeler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "BakimLoglari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    PlanId = table.Column<int>(type: "int", nullable: false),
                    YapanKullaniciId = table.Column<int>(type: "int", nullable: true),
                    TedarikciId = table.Column<int>(type: "int", nullable: true),
                    YapilmaTarihi = table.Column<DateTime>(type: "datetime2", nullable: false),
                    SureDakika = table.Column<int>(type: "int", nullable: true),
                    GerceklesenMaliyet = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    Sonuc = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false, defaultValue: "tamamlandi"),
                    Notlar = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    EkDosyaUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BakimLoglari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BakimLoglari_BakimPlanlari_PlanId",
                        column: x => x.PlanId,
                        principalTable: "BakimPlanlari",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BakimLoglari_Kullanicilar_YapanKullaniciId",
                        column: x => x.YapanKullaniciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_BakimLoglari_Tedarikciler_TedarikciId",
                        column: x => x.TedarikciId,
                        principalTable: "Tedarikciler",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_AidatKategorileri_SiteId",
                table: "AidatKategorileri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_AidatTahakkuklari_AidatKategoriId",
                table: "AidatTahakkuklari",
                column: "AidatKategoriId");

            migrationBuilder.CreateIndex(
                name: "IX_AidatTahakkuklari_BirimId",
                table: "AidatTahakkuklari",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_AidatTahakkuklari_MaliYilId",
                table: "AidatTahakkuklari",
                column: "MaliYilId");

            migrationBuilder.CreateIndex(
                name: "IX_AidatTahakkuklari_SiteId",
                table: "AidatTahakkuklari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_AileUyeleri_SakinId",
                table: "AileUyeleri",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_AnahtarLoglari_BirimId",
                table: "AnahtarLoglari",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_AnketCevaplari_AnketId",
                table: "AnketCevaplari",
                column: "AnketId");

            migrationBuilder.CreateIndex(
                name: "IX_AnketCevaplari_BirimId",
                table: "AnketCevaplari",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_AnketCevaplari_SakinId",
                table: "AnketCevaplari",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_AnketCevaplari_SoruId",
                table: "AnketCevaplari",
                column: "SoruId");

            migrationBuilder.CreateIndex(
                name: "IX_AnketGeriBildirimleri_AnketId",
                table: "AnketGeriBildirimleri",
                column: "AnketId");

            migrationBuilder.CreateIndex(
                name: "IX_AnketGeriBildirimleri_KullaniciId",
                table: "AnketGeriBildirimleri",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_Anketler_OlusturanKullaniciId",
                table: "Anketler",
                column: "OlusturanKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_Anketler_SiteId",
                table: "Anketler",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_AnketSorulari_AnketId",
                table: "AnketSorulari",
                column: "AnketId");

            migrationBuilder.CreateIndex(
                name: "IX_ApiAnahtarlari_OlusturanKullaniciId",
                table: "ApiAnahtarlari",
                column: "OlusturanKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_ApiAnahtarlari_SiteId",
                table: "ApiAnahtarlari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_ApiEntegrasyonlari_SiteId",
                table: "ApiEntegrasyonlari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Araclar_AtanmisParkId",
                table: "Araclar",
                column: "AtanmisParkId");

            migrationBuilder.CreateIndex(
                name: "IX_Araclar_BirimId",
                table: "Araclar",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_Araclar_Plaka",
                table: "Araclar",
                column: "Plaka",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Araclar_SakinId",
                table: "Araclar",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_Avukatlar_SiteId",
                table: "Avukatlar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimKategorileri_SiteId",
                table: "BakimKategorileri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimKategorileri_UstKategoriId",
                table: "BakimKategorileri",
                column: "UstKategoriId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimLoglari_PlanId",
                table: "BakimLoglari",
                column: "PlanId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimLoglari_TedarikciId",
                table: "BakimLoglari",
                column: "TedarikciId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimLoglari_YapanKullaniciId",
                table: "BakimLoglari",
                column: "YapanKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimLoglari_YapilmaTarihi",
                table: "BakimLoglari",
                column: "YapilmaTarihi");

            migrationBuilder.CreateIndex(
                name: "IX_BakimPlanlari_AtananTedarikci",
                table: "BakimPlanlari",
                column: "AtananTedarikci");

            migrationBuilder.CreateIndex(
                name: "IX_BakimPlanlari_DemirbasId",
                table: "BakimPlanlari",
                column: "DemirbasId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimPlanlari_OrtakAlanId",
                table: "BakimPlanlari",
                column: "OrtakAlanId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimPlanlari_SiteId",
                table: "BakimPlanlari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimTalepler_BildirenSakinId",
                table: "BakimTalepler",
                column: "BildirenSakinId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimTalepler_BirimId",
                table: "BakimTalepler",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimTalepler_Durum",
                table: "BakimTalepler",
                column: "Durum");

            migrationBuilder.CreateIndex(
                name: "IX_BakimTalepler_KategoriId",
                table: "BakimTalepler",
                column: "KategoriId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimTalepler_OrtakAlanId",
                table: "BakimTalepler",
                column: "OrtakAlanId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimTalepler_SiteId",
                table: "BakimTalepler",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_BakimTalepler_TalepNo",
                table: "BakimTalepler",
                column: "TalepNo",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_BakimTalepler_TedarikciId",
                table: "BakimTalepler",
                column: "TedarikciId");

            migrationBuilder.CreateIndex(
                name: "IX_BankaHesaplari_IBAN",
                table: "BankaHesaplari",
                column: "IBAN",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_BankaHesaplari_SiteId",
                table: "BankaHesaplari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_BankaIslemleri_BankaHesapId",
                table: "BankaIslemleri",
                column: "BankaHesapId");

            migrationBuilder.CreateIndex(
                name: "IX_BankaIslemleri_IslemTarihi",
                table: "BankaIslemleri",
                column: "IslemTarihi");

            migrationBuilder.CreateIndex(
                name: "IX_BelgeKasalari_SiteId",
                table: "BelgeKasalari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_BelgeKasalari_YukleyenKullaniciId",
                table: "BelgeKasalari",
                column: "YukleyenKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_BelgeSablonlari_SiteId",
                table: "BelgeSablonlari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_BildirimLoglari_AliciKullaniciId",
                table: "BildirimLoglari",
                column: "AliciKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_BildirimLoglari_SablonId",
                table: "BildirimLoglari",
                column: "SablonId");

            migrationBuilder.CreateIndex(
                name: "IX_BildirimLoglari_SiteId",
                table: "BildirimLoglari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_BildirimSablonlari_SiteId",
                table: "BildirimSablonlari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Birimler_BirimTipiId",
                table: "Birimler",
                column: "BirimTipiId");

            migrationBuilder.CreateIndex(
                name: "IX_Birimler_BlokId_BirimNo",
                table: "Birimler",
                columns: new[] { "BlokId", "BirimNo" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Birimler_SiteId",
                table: "Birimler",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_BirimTipleri_Kod",
                table: "BirimTipleri",
                column: "Kod",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Bloklar_EtapId",
                table: "Bloklar",
                column: "EtapId");

            migrationBuilder.CreateIndex(
                name: "IX_Bloklar_SiteId",
                table: "Bloklar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Bloklar_SiteId_BlokKodu",
                table: "Bloklar",
                columns: new[] { "SiteId", "BlokKodu" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_BorcTakipleri_AtananKullaniciId",
                table: "BorcTakipleri",
                column: "AtananKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_BorcTakipleri_BirimId",
                table: "BorcTakipleri",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_BorcTakipleri_SakinId",
                table: "BorcTakipleri",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_BorcTakipleri_SiteId",
                table: "BorcTakipleri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_BorcTaksitlendirmeleri_SakinId",
                table: "BorcTaksitlendirmeleri",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_Bultenler_SiteId",
                table: "Bultenler",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_ButcePlanlari_GiderKategoriId",
                table: "ButcePlanlari",
                column: "GiderKategoriId");

            migrationBuilder.CreateIndex(
                name: "IX_ButcePlanlari_HesapId",
                table: "ButcePlanlari",
                column: "HesapId");

            migrationBuilder.CreateIndex(
                name: "IX_ButcePlanlari_MaliYilId",
                table: "ButcePlanlari",
                column: "MaliYilId");

            migrationBuilder.CreateIndex(
                name: "IX_ButcePlanlari_SiteId",
                table: "ButcePlanlari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_CihazBakimLoglari_DemirbasId",
                table: "CihazBakimLoglari",
                column: "DemirbasId");

            migrationBuilder.CreateIndex(
                name: "IX_Demirbaslar_OrtakAlanId",
                table: "Demirbaslar",
                column: "OrtakAlanId");

            migrationBuilder.CreateIndex(
                name: "IX_Demirbaslar_SiteId",
                table: "Demirbaslar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_DenetimLoglari_KullaniciId",
                table: "DenetimLoglari",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_DenetimLoglari_SiteId",
                table: "DenetimLoglari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_DenetimLoglari_ZamanDamgasi",
                table: "DenetimLoglari",
                column: "ZamanDamgasi");

            migrationBuilder.CreateIndex(
                name: "IX_Departmanlar_SiteId",
                table: "Departmanlar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Departmanlar_YoneticiId",
                table: "Departmanlar",
                column: "YoneticiId");

            migrationBuilder.CreateIndex(
                name: "IX_Depolar_AtanmisBirimId",
                table: "Depolar",
                column: "AtanmisBirimId");

            migrationBuilder.CreateIndex(
                name: "IX_Depolar_BlokId",
                table: "Depolar",
                column: "BlokId");

            migrationBuilder.CreateIndex(
                name: "IX_Depolar_SiteId",
                table: "Depolar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_DevriyeLoglari_BaslangicZamani",
                table: "DevriyeLoglari",
                column: "BaslangicZamani");

            migrationBuilder.CreateIndex(
                name: "IX_DevriyeLoglari_PersonelId",
                table: "DevriyeLoglari",
                column: "PersonelId");

            migrationBuilder.CreateIndex(
                name: "IX_DevriyeLoglari_RotaId",
                table: "DevriyeLoglari",
                column: "RotaId");

            migrationBuilder.CreateIndex(
                name: "IX_DevriyeLoglari_SiteId",
                table: "DevriyeLoglari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_DevriyeRotalari_SiteId",
                table: "DevriyeRotalari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Duyurular_SiteId",
                table: "Duyurular",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Duyurular_YayinlayanKullaniciId",
                table: "Duyurular",
                column: "YayinlayanKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_Duyurular_YayinTarihi",
                table: "Duyurular",
                column: "YayinTarihi");

            migrationBuilder.CreateIndex(
                name: "IX_DuyuruOkumaKayitlari_KullaniciId",
                table: "DuyuruOkumaKayitlari",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_EkipmanKataloglari_SiteId",
                table: "EkipmanKataloglari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_EkipmanKataloglari_TesisId",
                table: "EkipmanKataloglari",
                column: "TesisId");

            migrationBuilder.CreateIndex(
                name: "IX_EkipmanKiralamalar_EkipmanId",
                table: "EkipmanKiralamalar",
                column: "EkipmanId");

            migrationBuilder.CreateIndex(
                name: "IX_EkipmanKiralamalar_OdemeId",
                table: "EkipmanKiralamalar",
                column: "OdemeId");

            migrationBuilder.CreateIndex(
                name: "IX_EkipmanKiralamalar_SakinId",
                table: "EkipmanKiralamalar",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_EnerjiSayaclari_BirimId",
                table: "EnerjiSayaclari",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_EnerjiSayaclari_OrtakAlanId",
                table: "EnerjiSayaclari",
                column: "OrtakAlanId");

            migrationBuilder.CreateIndex(
                name: "IX_EnerjiSayaclari_SayacSeriNo",
                table: "EnerjiSayaclari",
                column: "SayacSeriNo",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_EntegrasyonLoglari_ApiAnahtarId",
                table: "EntegrasyonLoglari",
                column: "ApiAnahtarId");

            migrationBuilder.CreateIndex(
                name: "IX_EpostaSablonlari_SiteId",
                table: "EpostaSablonlari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_ErisimKartlari_KartUID",
                table: "ErisimKartlari",
                column: "KartUID",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_ErisimKartlari_SakinId",
                table: "ErisimKartlari",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_Etaplar_SiteId",
                table: "Etaplar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Etaplar_SiteId_EtapNo",
                table: "Etaplar",
                columns: new[] { "SiteId", "EtapNo" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_EtkinlikKatilimcilar_SakinId",
                table: "EtkinlikKatilimcilar",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_EvcilHayvanlar_BirimId",
                table: "EvcilHayvanlar",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_EvcilHayvanlar_CipNumarasi",
                table: "EvcilHayvanlar",
                column: "CipNumarasi",
                unique: true,
                filter: "[CipNumarasi] IS NOT NULL");

            migrationBuilder.CreateIndex(
                name: "IX_EvcilHayvanlar_SakinId",
                table: "EvcilHayvanlar",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_Faturalar_GiderKategoriId",
                table: "Faturalar",
                column: "GiderKategoriId");

            migrationBuilder.CreateIndex(
                name: "IX_Faturalar_OnaylayanKullaniciId",
                table: "Faturalar",
                column: "OnaylayanKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_Faturalar_SiteId",
                table: "Faturalar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Faturalar_TedarikciId",
                table: "Faturalar",
                column: "TedarikciId");

            migrationBuilder.CreateIndex(
                name: "IX_FaturaOdemeleri_BankaHesapId",
                table: "FaturaOdemeleri",
                column: "BankaHesapId");

            migrationBuilder.CreateIndex(
                name: "IX_FaturaOdemeleri_FaturaId",
                table: "FaturaOdemeleri",
                column: "FaturaId");

            migrationBuilder.CreateIndex(
                name: "IX_FaturaOdemeleri_KasaSandikId",
                table: "FaturaOdemeleri",
                column: "KasaSandikId");

            migrationBuilder.CreateIndex(
                name: "IX_GecikmeFaizKurallari_AidatKategoriId",
                table: "GecikmeFaizKurallari",
                column: "AidatKategoriId");

            migrationBuilder.CreateIndex(
                name: "IX_GecikmeFaizKurallari_SiteId",
                table: "GecikmeFaizKurallari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_GecikmeFaizTahakkuklari_AffedenKullaniciId",
                table: "GecikmeFaizTahakkuklari",
                column: "AffedenKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_GecikmeFaizTahakkuklari_KuralId",
                table: "GecikmeFaizTahakkuklari",
                column: "KuralId");

            migrationBuilder.CreateIndex(
                name: "IX_GecikmeFaizTahakkuklari_TahakkukId",
                table: "GecikmeFaizTahakkuklari",
                column: "TahakkukId");

            migrationBuilder.CreateIndex(
                name: "IX_GenelToplantilar_SiteId",
                table: "GenelToplantilar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_GiderDagitimlari_BirimId",
                table: "GiderDagitimlari",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_GiderDagitimlari_GiderId",
                table: "GiderDagitimlari",
                column: "GiderId");

            migrationBuilder.CreateIndex(
                name: "IX_GiderKategorileri_SiteId",
                table: "GiderKategorileri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_GiderKategorileri_UstId",
                table: "GiderKategorileri",
                column: "UstId");

            migrationBuilder.CreateIndex(
                name: "IX_Giderler_FaturaId",
                table: "Giderler",
                column: "FaturaId");

            migrationBuilder.CreateIndex(
                name: "IX_Giderler_GiderKategoriId",
                table: "Giderler",
                column: "GiderKategoriId");

            migrationBuilder.CreateIndex(
                name: "IX_Giderler_OnaylayanKullaniciId",
                table: "Giderler",
                column: "OnaylayanKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_Giderler_SiteId",
                table: "Giderler",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Giderler_TedarikciId",
                table: "Giderler",
                column: "TedarikciId");

            migrationBuilder.CreateIndex(
                name: "IX_GirisKapilari_SiteId",
                table: "GirisKapilari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_GirisKayitlari_AracId",
                table: "GirisKayitlari",
                column: "AracId");

            migrationBuilder.CreateIndex(
                name: "IX_GirisKayitlari_KapiId",
                table: "GirisKayitlari",
                column: "KapiId");

            migrationBuilder.CreateIndex(
                name: "IX_GirisKayitlari_KartId",
                table: "GirisKayitlari",
                column: "KartId");

            migrationBuilder.CreateIndex(
                name: "IX_GirisKayitlari_OlayZamani",
                table: "GirisKayitlari",
                column: "OlayZamani");

            migrationBuilder.CreateIndex(
                name: "IX_HesapBakiyeGunlukleri_HesapId_BakiyeTarihi",
                table: "HesapBakiyeGunlukleri",
                columns: new[] { "HesapId", "BakiyeTarihi" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_HesapPlanlari_HesapKodu",
                table: "HesapPlanlari",
                column: "HesapKodu",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_HesapPlanlari_UstHesapId",
                table: "HesapPlanlari",
                column: "UstHesapId");

            migrationBuilder.CreateIndex(
                name: "IX_HizmetSaglayicilar_SiteId",
                table: "HizmetSaglayicilar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_HukukiIhtarlar_AvukatId",
                table: "HukukiIhtarlar",
                column: "AvukatId");

            migrationBuilder.CreateIndex(
                name: "IX_HukukiIhtarlar_BirimId",
                table: "HukukiIhtarlar",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_HukukiIhtarlar_SakinId",
                table: "HukukiIhtarlar",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_HukukiIhtarlar_SiteId",
                table: "HukukiIhtarlar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_HukukiTakipler_AvukatId",
                table: "HukukiTakipler",
                column: "AvukatId");

            migrationBuilder.CreateIndex(
                name: "IX_HukukiTakipler_BirimId",
                table: "HukukiTakipler",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_HukukiTakipler_SakinId",
                table: "HukukiTakipler",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_IcraDosyalari_AvukatId",
                table: "IcraDosyalari",
                column: "AvukatId");

            migrationBuilder.CreateIndex(
                name: "IX_IcraDosyalari_BirimId",
                table: "IcraDosyalari",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_IcraDosyalari_SakinId",
                table: "IcraDosyalari",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_IcraDosyalari_SiteId",
                table: "IcraDosyalari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_IhracatIthalatLoglari_KullaniciId",
                table: "IhracatIthalatLoglari",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_Ilceler_SehirId",
                table: "Ilceler",
                column: "SehirId");

            migrationBuilder.CreateIndex(
                name: "IX_IndirimKurallari_SiteId",
                table: "IndirimKurallari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_IOTCihazlar_MacAdres",
                table: "IOTCihazlar",
                column: "MacAdres",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_IOTCihazlar_OrtakAlanId",
                table: "IOTCihazlar",
                column: "OrtakAlanId");

            migrationBuilder.CreateIndex(
                name: "IX_IOTCihazLoglari_CihazId",
                table: "IOTCihazLoglari",
                column: "CihazId");

            migrationBuilder.CreateIndex(
                name: "IX_IOTCihazLoglari_KullaniciId",
                table: "IOTCihazLoglari",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_IOTUyari_CihazId",
                table: "IOTUyari",
                column: "CihazId");

            migrationBuilder.CreateIndex(
                name: "IX_IOTUyari_OlusturulmaTarihi",
                table: "IOTUyari",
                column: "OlusturulmaTarihi");

            migrationBuilder.CreateIndex(
                name: "IX_IpBeyazListeleri_SiteId",
                table: "IpBeyazListeleri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_IsEmirleri_Durum",
                table: "IsEmirleri",
                column: "Durum");

            migrationBuilder.CreateIndex(
                name: "IX_IsEmirleri_TalepId",
                table: "IsEmirleri",
                column: "TalepId");

            migrationBuilder.CreateIndex(
                name: "IX_IsEmirleri_TedarikciId",
                table: "IsEmirleri",
                column: "TedarikciId");

            migrationBuilder.CreateIndex(
                name: "IX_IsEmirleri_UstIsEmriId",
                table: "IsEmirleri",
                column: "UstIsEmriId");

            migrationBuilder.CreateIndex(
                name: "IX_IsEmriParcalari_IsEmriId",
                table: "IsEmriParcalari",
                column: "IsEmriId");

            migrationBuilder.CreateIndex(
                name: "IX_IzinTalepleri_BaslangicTarihi",
                table: "IzinTalepleri",
                column: "BaslangicTarihi");

            migrationBuilder.CreateIndex(
                name: "IX_IzinTalepleri_OnaylayanKullaniciId",
                table: "IzinTalepleri",
                column: "OnaylayanKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_IzinTalepleri_PersonelId",
                table: "IzinTalepleri",
                column: "PersonelId");

            migrationBuilder.CreateIndex(
                name: "IX_JeneratorLoglari_SiteId",
                table: "JeneratorLoglari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_KargoTeslimatlari_BirimId",
                table: "KargoTeslimatlari",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_KasaIslemleri_IslemTarihi",
                table: "KasaIslemleri",
                column: "IslemTarihi");

            migrationBuilder.CreateIndex(
                name: "IX_KasaIslemleri_KasaSandikId",
                table: "KasaIslemleri",
                column: "KasaSandikId");

            migrationBuilder.CreateIndex(
                name: "IX_KasaIslemleri_YapanKullaniciId",
                table: "KasaIslemleri",
                column: "YapanKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_KasaSandiklari_SiteId",
                table: "KasaSandiklari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_KasaSandiklari_SorumluKullaniciId",
                table: "KasaSandiklari",
                column: "SorumluKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_KatPlanlari_BlokId",
                table: "KatPlanlari",
                column: "BlokId");

            migrationBuilder.CreateIndex(
                name: "IX_KayipBuluntular_SiteId",
                table: "KayipBuluntular",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_KayipBuluntular_TalepEdenKullaniciId",
                table: "KayipBuluntular",
                column: "TalepEdenKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_KimlikDogrulamaLoglari_KullaniciId",
                table: "KimlikDogrulamaLoglari",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_Kiralamalar_BirimId",
                table: "Kiralamalar",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_Kiralamalar_KiraciId",
                table: "Kiralamalar",
                column: "KiraciId");

            migrationBuilder.CreateIndex(
                name: "IX_Kiralamalar_SahipId",
                table: "Kiralamalar",
                column: "SahipId");

            migrationBuilder.CreateIndex(
                name: "IX_KisiselVeriTalepleri_IsleyenKullaniciId",
                table: "KisiselVeriTalepleri",
                column: "IsleyenKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_KisiselVeriTalepleri_KullaniciId",
                table: "KisiselVeriTalepleri",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_Kullanicilar_Eposta",
                table: "Kullanicilar",
                column: "Eposta",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Kullanicilar_TCKimlikNo",
                table: "Kullanicilar",
                column: "TCKimlikNo",
                unique: true,
                filter: "[TCKimlikNo] IS NOT NULL");

            migrationBuilder.CreateIndex(
                name: "IX_KullaniciRizalari_KullaniciId",
                table: "KullaniciRizalari",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_KullaniciRolleri_KullaniciId",
                table: "KullaniciRolleri",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_KullaniciRolleri_RolId",
                table: "KullaniciRolleri",
                column: "RolId");

            migrationBuilder.CreateIndex(
                name: "IX_KullaniciRolleri_SiteId",
                table: "KullaniciRolleri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_KullaniciRolleri_SiteId1",
                table: "KullaniciRolleri",
                column: "SiteId1");

            migrationBuilder.CreateIndex(
                name: "IX_Mahalleler_IlceId",
                table: "Mahalleler",
                column: "IlceId");

            migrationBuilder.CreateIndex(
                name: "IX_MaliYillar_SiteId",
                table: "MaliYillar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_MaliYillar_SiteId_Yil",
                table: "MaliYillar",
                columns: new[] { "SiteId", "Yil" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Mesajlar_AliciId",
                table: "Mesajlar",
                column: "AliciId");

            migrationBuilder.CreateIndex(
                name: "IX_Mesajlar_BirimId",
                table: "Mesajlar",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_Mesajlar_GonderenId",
                table: "Mesajlar",
                column: "GonderenId");

            migrationBuilder.CreateIndex(
                name: "IX_Mesajlar_GonderimZamani",
                table: "Mesajlar",
                column: "GonderimZamani");

            migrationBuilder.CreateIndex(
                name: "IX_Mesajlar_UstMesajId",
                table: "Mesajlar",
                column: "UstMesajId");

            migrationBuilder.CreateIndex(
                name: "IX_Misafirler_SakinId",
                table: "Misafirler",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_MulkIyeleri_BirimId",
                table: "MulkIyeleri",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_MulkIyeleri_SakinId",
                table: "MulkIyeleri",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_Odemeler_BankaHesapId",
                table: "Odemeler",
                column: "BankaHesapId");

            migrationBuilder.CreateIndex(
                name: "IX_Odemeler_BirimId",
                table: "Odemeler",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_Odemeler_KasaSandikId",
                table: "Odemeler",
                column: "KasaSandikId");

            migrationBuilder.CreateIndex(
                name: "IX_Odemeler_OdemeYontemiId",
                table: "Odemeler",
                column: "OdemeYontemiId");

            migrationBuilder.CreateIndex(
                name: "IX_Odemeler_SakinId",
                table: "Odemeler",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_Odemeler_SiteId",
                table: "Odemeler",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Odemeler_TahakkukId",
                table: "Odemeler",
                column: "TahakkukId");

            migrationBuilder.CreateIndex(
                name: "IX_OdemePlanlari_SakinId",
                table: "OdemePlanlari",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_OdemeYontemleri_Kod",
                table: "OdemeYontemleri",
                column: "Kod",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Olaylar_BildirenKullaniciId",
                table: "Olaylar",
                column: "BildirenKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_Olaylar_SiteId",
                table: "Olaylar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_OrtakAlanlar_BlokId",
                table: "OrtakAlanlar",
                column: "BlokId");

            migrationBuilder.CreateIndex(
                name: "IX_OrtakAlanlar_EtapId",
                table: "OrtakAlanlar",
                column: "EtapId");

            migrationBuilder.CreateIndex(
                name: "IX_OrtakAlanlar_SiteId",
                table: "OrtakAlanlar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_OtoparkAlanlari_AtanmisBirimId",
                table: "OtoparkAlanlari",
                column: "AtanmisBirimId");

            migrationBuilder.CreateIndex(
                name: "IX_OtoparkAlanlari_BlokId",
                table: "OtoparkAlanlari",
                column: "BlokId");

            migrationBuilder.CreateIndex(
                name: "IX_OtoparkAlanlari_SiteId",
                table: "OtoparkAlanlari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_OylamaSecenekleri_OylamaId",
                table: "OylamaSecenekleri",
                column: "OylamaId");

            migrationBuilder.CreateIndex(
                name: "IX_OylamaSistemleri_OlusturanKullaniciId",
                table: "OylamaSistemleri",
                column: "OlusturanKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_OylamaSistemleri_SiteId",
                table: "OylamaSistemleri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Oylar_BirimId",
                table: "Oylar",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_Oylar_KullaniciId",
                table: "Oylar",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_Oylar_OylamaSistemId",
                table: "Oylar",
                column: "OylamaSistemId");

            migrationBuilder.CreateIndex(
                name: "IX_Oylar_SecenekId",
                table: "Oylar",
                column: "SecenekId");

            migrationBuilder.CreateIndex(
                name: "IX_Personeller_DepartmanId",
                table: "Personeller",
                column: "DepartmanId");

            migrationBuilder.CreateIndex(
                name: "IX_Personeller_KullaniciId",
                table: "Personeller",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_Personeller_SiteId",
                table: "Personeller",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_PersonelProgramlari_PersonelId",
                table: "PersonelProgramlari",
                column: "PersonelId");

            migrationBuilder.CreateIndex(
                name: "IX_PersonelProgramlari_VardiyaId",
                table: "PersonelProgramlari",
                column: "VardiyaId");

            migrationBuilder.CreateIndex(
                name: "IX_PlakaTanimaOlaylari_AracId",
                table: "PlakaTanimaOlaylari",
                column: "AracId");

            migrationBuilder.CreateIndex(
                name: "IX_PlakaTanimaOlaylari_KapiId",
                table: "PlakaTanimaOlaylari",
                column: "KapiId");

            migrationBuilder.CreateIndex(
                name: "IX_PlakaTanimaOlaylari_SiteId",
                table: "PlakaTanimaOlaylari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_RaporTanimlari_SiteId",
                table: "RaporTanimlari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_RefreshTokenlar_KullaniciId",
                table: "RefreshTokenlar",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_RefreshTokenlar_Token",
                table: "RefreshTokenlar",
                column: "Token",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Rezervasyonlar_BirimId",
                table: "Rezervasyonlar",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_Rezervasyonlar_OdemeId",
                table: "Rezervasyonlar",
                column: "OdemeId");

            migrationBuilder.CreateIndex(
                name: "IX_Rezervasyonlar_SakinId",
                table: "Rezervasyonlar",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_Rezervasyonlar_SiteId",
                table: "Rezervasyonlar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Rezervasyonlar_TesisId",
                table: "Rezervasyonlar",
                column: "TesisId");

            migrationBuilder.CreateIndex(
                name: "IX_Rezervasyonlar_TesisId_RezervasyonTarihi_BaslangicSaati_BitisSaati",
                table: "Rezervasyonlar",
                columns: new[] { "TesisId", "RezervasyonTarihi", "BaslangicSaati", "BitisSaati" });

            migrationBuilder.CreateIndex(
                name: "IX_Roller_RolAdi",
                table: "Roller",
                column: "RolAdi",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_RolYetkileri_RolId",
                table: "RolYetkileri",
                column: "RolId");

            migrationBuilder.CreateIndex(
                name: "IX_RolYetkileri_YetkiId",
                table: "RolYetkileri",
                column: "YetkiId");

            migrationBuilder.CreateIndex(
                name: "IX_Sakinler_Eposta",
                table: "Sakinler",
                column: "Eposta");

            migrationBuilder.CreateIndex(
                name: "IX_Sakinler_KullaniciId",
                table: "Sakinler",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_Sakinler_TCKimlikNo",
                table: "Sakinler",
                column: "TCKimlikNo",
                unique: true,
                filter: "[TCKimlikNo] IS NOT NULL");

            migrationBuilder.CreateIndex(
                name: "IX_SarfMalzemeIslemleri_MalzemeId",
                table: "SarfMalzemeIslemleri",
                column: "MalzemeId");

            migrationBuilder.CreateIndex(
                name: "IX_SarfMalzemeIslemleri_ReferansIsEmriId",
                table: "SarfMalzemeIslemleri",
                column: "ReferansIsEmriId");

            migrationBuilder.CreateIndex(
                name: "IX_SarfMalzemeIslemleri_YapanKullaniciId",
                table: "SarfMalzemeIslemleri",
                column: "YapanKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_SarfMalzemeler_SiteId",
                table: "SarfMalzemeler",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_SarfMalzemeler_TedarikciId",
                table: "SarfMalzemeler",
                column: "TedarikciId");

            migrationBuilder.CreateIndex(
                name: "IX_SayacOkumlari_EnerjiSayacId",
                table: "SayacOkumlari",
                column: "EnerjiSayacId");

            migrationBuilder.CreateIndex(
                name: "IX_SayacOkumlari_OkumaTarihi",
                table: "SayacOkumlari",
                column: "OkumaTarihi");

            migrationBuilder.CreateIndex(
                name: "IX_Sehirler_UlkeId",
                table: "Sehirler",
                column: "UlkeId");

            migrationBuilder.CreateIndex(
                name: "IX_SistemAyarlari_SiteId",
                table: "SistemAyarlari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_Siteler_MahalleId",
                table: "Siteler",
                column: "MahalleId");

            migrationBuilder.CreateIndex(
                name: "IX_SosyalEtkinlikler_SiteId",
                table: "SosyalEtkinlikler",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_SSSler_SiteId",
                table: "SSSler",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_TalepYorumlari_KullaniciId",
                table: "TalepYorumlari",
                column: "KullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_TalepYorumlari_TalepId",
                table: "TalepYorumlari",
                column: "TalepId");

            migrationBuilder.CreateIndex(
                name: "IX_TasinmaKayitlari_BirimId",
                table: "TasinmaKayitlari",
                column: "BirimId");

            migrationBuilder.CreateIndex(
                name: "IX_TasinmaKayitlari_SakinId",
                table: "TasinmaKayitlari",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_Tedarikciler_SiteId",
                table: "Tedarikciler",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_TedarikciSozlesmeleri_SiteId",
                table: "TedarikciSozlesmeleri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_TedarikciSozlesmeleri_TedarikciId",
                table: "TedarikciSozlesmeleri",
                column: "TedarikciId");

            migrationBuilder.CreateIndex(
                name: "IX_Tesisler_SiteId",
                table: "Tesisler",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_TesisUyelikleri_OdemeId",
                table: "TesisUyelikleri",
                column: "OdemeId");

            migrationBuilder.CreateIndex(
                name: "IX_TesisUyelikleri_PaketId",
                table: "TesisUyelikleri",
                column: "PaketId");

            migrationBuilder.CreateIndex(
                name: "IX_TesisUyelikleri_SakinId",
                table: "TesisUyelikleri",
                column: "SakinId");

            migrationBuilder.CreateIndex(
                name: "IX_ToplantiKararlari_ToplantiId",
                table: "ToplantiKararlari",
                column: "ToplantiId");

            migrationBuilder.CreateIndex(
                name: "IX_UyelikPaketleri_SiteId",
                table: "UyelikPaketleri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_VardiyaDevirLoglari_CikanPersonelId",
                table: "VardiyaDevirLoglari",
                column: "CikanPersonelId");

            migrationBuilder.CreateIndex(
                name: "IX_VardiyaDevirLoglari_PersonelId",
                table: "VardiyaDevirLoglari",
                column: "PersonelId");

            migrationBuilder.CreateIndex(
                name: "IX_Vardiyalar_DepartmanId",
                table: "Vardiyalar",
                column: "DepartmanId");

            migrationBuilder.CreateIndex(
                name: "IX_VergiTanimlari_VergiAdi",
                table: "VergiTanimlari",
                column: "VergiAdi",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_YardimMasasiMakaleleri_SiteId",
                table: "YardimMasasiMakaleleri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_YedekParcaIslemleri_ParcaId",
                table: "YedekParcaIslemleri",
                column: "ParcaId");

            migrationBuilder.CreateIndex(
                name: "IX_YedekParcaIslemleri_TalepId",
                table: "YedekParcaIslemleri",
                column: "TalepId");

            migrationBuilder.CreateIndex(
                name: "IX_YedekParcaIslemleri_YapanKullaniciId",
                table: "YedekParcaIslemleri",
                column: "YapanKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_YedekParcaKategorileri_SiteId",
                table: "YedekParcaKategorileri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_YedekParcaKategorileri_UstKategoriId",
                table: "YedekParcaKategorileri",
                column: "UstKategoriId");

            migrationBuilder.CreateIndex(
                name: "IX_YedekParcalar_KategoriId",
                table: "YedekParcalar",
                column: "KategoriId");

            migrationBuilder.CreateIndex(
                name: "IX_YedekParcalar_SiteId",
                table: "YedekParcalar",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_YedekParcalar_TedarikciId",
                table: "YedekParcalar",
                column: "TedarikciId");

            migrationBuilder.CreateIndex(
                name: "IX_Yetkiler_Modul_Eylem_Kaynak",
                table: "Yetkiler",
                columns: new[] { "Modul", "Eylem", "Kaynak" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_YevmiyeFisleri_FisNo",
                table: "YevmiyeFisleri",
                column: "FisNo",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_YevmiyeFisleri_FisTarihi",
                table: "YevmiyeFisleri",
                column: "FisTarihi");

            migrationBuilder.CreateIndex(
                name: "IX_YevmiyeFisleri_KaydedenKullaniciId",
                table: "YevmiyeFisleri",
                column: "KaydedenKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_YevmiyeFisleri_SiteId",
                table: "YevmiyeFisleri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_YevmiyeSatirlari_HesapId",
                table: "YevmiyeSatirlari",
                column: "HesapId");

            migrationBuilder.CreateIndex(
                name: "IX_YevmiyeSatirlari_YevmiyeFisId",
                table: "YevmiyeSatirlari",
                column: "YevmiyeFisId");

            migrationBuilder.CreateIndex(
                name: "IX_YoklamaKayitlari_PersonelId",
                table: "YoklamaKayitlari",
                column: "PersonelId");

            migrationBuilder.CreateIndex(
                name: "IX_YoklamaKayitlari_VardiyaId",
                table: "YoklamaKayitlari",
                column: "VardiyaId");

            migrationBuilder.CreateIndex(
                name: "IX_YonetimKuruluKararlari_SiteId",
                table: "YonetimKuruluKararlari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_YonetimKuruluKararlari_ToplantiId",
                table: "YonetimKuruluKararlari",
                column: "ToplantiId");

            migrationBuilder.CreateIndex(
                name: "IX_YonetimKuruluToplantilari_SiteId",
                table: "YonetimKuruluToplantilari",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_ZiyaretciKaraListeleri_EkleyenKullaniciId",
                table: "ZiyaretciKaraListeleri",
                column: "EkleyenKullaniciId");

            migrationBuilder.CreateIndex(
                name: "IX_ZiyaretciKaraListeleri_SiteId",
                table: "ZiyaretciKaraListeleri",
                column: "SiteId");

            migrationBuilder.CreateIndex(
                name: "IX_ZiyaretciKayitlari_EvSahibiBirimId",
                table: "ZiyaretciKayitlari",
                column: "EvSahibiBirimId");

            migrationBuilder.CreateIndex(
                name: "IX_ZiyaretciKayitlari_EvSahibiSakinId",
                table: "ZiyaretciKayitlari",
                column: "EvSahibiSakinId");

            migrationBuilder.CreateIndex(
                name: "IX_ZiyaretciKayitlari_GirisZamani",
                table: "ZiyaretciKayitlari",
                column: "GirisZamani");

            migrationBuilder.CreateIndex(
                name: "IX_ZiyaretciKayitlari_KapiId",
                table: "ZiyaretciKayitlari",
                column: "KapiId");

            migrationBuilder.CreateIndex(
                name: "IX_ZiyaretciKayitlari_SiteId",
                table: "ZiyaretciKayitlari",
                column: "SiteId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AileUyeleri");

            migrationBuilder.DropTable(
                name: "AnahtarLoglari");

            migrationBuilder.DropTable(
                name: "AnketCevaplari");

            migrationBuilder.DropTable(
                name: "AnketGeriBildirimleri");

            migrationBuilder.DropTable(
                name: "ApiEntegrasyonlari");

            migrationBuilder.DropTable(
                name: "BakimLoglari");

            migrationBuilder.DropTable(
                name: "BankaIslemleri");

            migrationBuilder.DropTable(
                name: "BelgeKasalari");

            migrationBuilder.DropTable(
                name: "BelgeSablonlari");

            migrationBuilder.DropTable(
                name: "BildirimLoglari");

            migrationBuilder.DropTable(
                name: "BorcTakipleri");

            migrationBuilder.DropTable(
                name: "BorcTaksitlendirmeleri");

            migrationBuilder.DropTable(
                name: "Bultenler");

            migrationBuilder.DropTable(
                name: "ButcePlanlari");

            migrationBuilder.DropTable(
                name: "CihazBakimLoglari");

            migrationBuilder.DropTable(
                name: "DenetimLoglari");

            migrationBuilder.DropTable(
                name: "Depolar");

            migrationBuilder.DropTable(
                name: "DevriyeLoglari");

            migrationBuilder.DropTable(
                name: "DuyuruOkumaKayitlari");

            migrationBuilder.DropTable(
                name: "EkipmanKiralamalar");

            migrationBuilder.DropTable(
                name: "EnerjiFiyatlari");

            migrationBuilder.DropTable(
                name: "EntegrasyonLoglari");

            migrationBuilder.DropTable(
                name: "EpostaSablonlari");

            migrationBuilder.DropTable(
                name: "EtkinlikKatilimcilar");

            migrationBuilder.DropTable(
                name: "EvcilHayvanlar");

            migrationBuilder.DropTable(
                name: "FaturaOdemeleri");

            migrationBuilder.DropTable(
                name: "GecikmeFaizTahakkuklari");

            migrationBuilder.DropTable(
                name: "GiderDagitimlari");

            migrationBuilder.DropTable(
                name: "GirisKayitlari");

            migrationBuilder.DropTable(
                name: "HesapBakiyeGunlukleri");

            migrationBuilder.DropTable(
                name: "HizmetSaglayicilar");

            migrationBuilder.DropTable(
                name: "HukukiIhtarlar");

            migrationBuilder.DropTable(
                name: "HukukiTakipler");

            migrationBuilder.DropTable(
                name: "IcraDosyalari");

            migrationBuilder.DropTable(
                name: "IhracatIthalatLoglari");

            migrationBuilder.DropTable(
                name: "IndirimKurallari");

            migrationBuilder.DropTable(
                name: "IOTCihazLoglari");

            migrationBuilder.DropTable(
                name: "IOTUyari");

            migrationBuilder.DropTable(
                name: "IpBeyazListeleri");

            migrationBuilder.DropTable(
                name: "IsEmriParcalari");

            migrationBuilder.DropTable(
                name: "IzinTalepleri");

            migrationBuilder.DropTable(
                name: "JeneratorLoglari");

            migrationBuilder.DropTable(
                name: "KargoTeslimatlari");

            migrationBuilder.DropTable(
                name: "KasaIslemleri");

            migrationBuilder.DropTable(
                name: "KatPlanlari");

            migrationBuilder.DropTable(
                name: "KayipBuluntular");

            migrationBuilder.DropTable(
                name: "KimlikDogrulamaLoglari");

            migrationBuilder.DropTable(
                name: "Kiralamalar");

            migrationBuilder.DropTable(
                name: "KisiselVeriTalepleri");

            migrationBuilder.DropTable(
                name: "KullaniciRizalari");

            migrationBuilder.DropTable(
                name: "KullaniciRolleri");

            migrationBuilder.DropTable(
                name: "Mesajlar");

            migrationBuilder.DropTable(
                name: "Misafirler");

            migrationBuilder.DropTable(
                name: "MulkIyeleri");

            migrationBuilder.DropTable(
                name: "OdemePlanlari");

            migrationBuilder.DropTable(
                name: "Olaylar");

            migrationBuilder.DropTable(
                name: "Oylar");

            migrationBuilder.DropTable(
                name: "PersonelProgramlari");

            migrationBuilder.DropTable(
                name: "PlakaTanimaOlaylari");

            migrationBuilder.DropTable(
                name: "RaporTanimlari");

            migrationBuilder.DropTable(
                name: "RefreshTokenlar");

            migrationBuilder.DropTable(
                name: "Rezervasyonlar");

            migrationBuilder.DropTable(
                name: "RolYetkileri");

            migrationBuilder.DropTable(
                name: "SarfMalzemeIslemleri");

            migrationBuilder.DropTable(
                name: "SayacOkumlari");

            migrationBuilder.DropTable(
                name: "SistemAyarlari");

            migrationBuilder.DropTable(
                name: "SistemSaglikLoglari");

            migrationBuilder.DropTable(
                name: "SLATanimlari");

            migrationBuilder.DropTable(
                name: "SSSler");

            migrationBuilder.DropTable(
                name: "TalepYorumlari");

            migrationBuilder.DropTable(
                name: "TasinmaKayitlari");

            migrationBuilder.DropTable(
                name: "TedarikciSozlesmeleri");

            migrationBuilder.DropTable(
                name: "TesisUyelikleri");

            migrationBuilder.DropTable(
                name: "ToplantiKararlari");

            migrationBuilder.DropTable(
                name: "VardiyaDevirLoglari");

            migrationBuilder.DropTable(
                name: "VergiTanimlari");

            migrationBuilder.DropTable(
                name: "VeriSaklamaPolitikalari");

            migrationBuilder.DropTable(
                name: "YardimMasasiMakaleleri");

            migrationBuilder.DropTable(
                name: "YedeklemeLoglari");

            migrationBuilder.DropTable(
                name: "YedekParcaIslemleri");

            migrationBuilder.DropTable(
                name: "YevmiyeSatirlari");

            migrationBuilder.DropTable(
                name: "YoklamaKayitlari");

            migrationBuilder.DropTable(
                name: "YonetimKuruluKararlari");

            migrationBuilder.DropTable(
                name: "ZiyaretciKaraListeleri");

            migrationBuilder.DropTable(
                name: "ZiyaretciKayitlari");

            migrationBuilder.DropTable(
                name: "AnketSorulari");

            migrationBuilder.DropTable(
                name: "BakimPlanlari");

            migrationBuilder.DropTable(
                name: "BildirimSablonlari");

            migrationBuilder.DropTable(
                name: "DevriyeRotalari");

            migrationBuilder.DropTable(
                name: "Duyurular");

            migrationBuilder.DropTable(
                name: "EkipmanKataloglari");

            migrationBuilder.DropTable(
                name: "ApiAnahtarlari");

            migrationBuilder.DropTable(
                name: "SosyalEtkinlikler");

            migrationBuilder.DropTable(
                name: "GecikmeFaizKurallari");

            migrationBuilder.DropTable(
                name: "Giderler");

            migrationBuilder.DropTable(
                name: "ErisimKartlari");

            migrationBuilder.DropTable(
                name: "Avukatlar");

            migrationBuilder.DropTable(
                name: "IOTCihazlar");

            migrationBuilder.DropTable(
                name: "OylamaSecenekleri");

            migrationBuilder.DropTable(
                name: "Araclar");

            migrationBuilder.DropTable(
                name: "Roller");

            migrationBuilder.DropTable(
                name: "Yetkiler");

            migrationBuilder.DropTable(
                name: "IsEmirleri");

            migrationBuilder.DropTable(
                name: "SarfMalzemeler");

            migrationBuilder.DropTable(
                name: "EnerjiSayaclari");

            migrationBuilder.DropTable(
                name: "Odemeler");

            migrationBuilder.DropTable(
                name: "UyelikPaketleri");

            migrationBuilder.DropTable(
                name: "GenelToplantilar");

            migrationBuilder.DropTable(
                name: "YedekParcalar");

            migrationBuilder.DropTable(
                name: "HesapPlanlari");

            migrationBuilder.DropTable(
                name: "YevmiyeFisleri");

            migrationBuilder.DropTable(
                name: "Personeller");

            migrationBuilder.DropTable(
                name: "Vardiyalar");

            migrationBuilder.DropTable(
                name: "YonetimKuruluToplantilari");

            migrationBuilder.DropTable(
                name: "GirisKapilari");

            migrationBuilder.DropTable(
                name: "Anketler");

            migrationBuilder.DropTable(
                name: "Demirbaslar");

            migrationBuilder.DropTable(
                name: "Tesisler");

            migrationBuilder.DropTable(
                name: "Faturalar");

            migrationBuilder.DropTable(
                name: "OylamaSistemleri");

            migrationBuilder.DropTable(
                name: "OtoparkAlanlari");

            migrationBuilder.DropTable(
                name: "BakimTalepler");

            migrationBuilder.DropTable(
                name: "AidatTahakkuklari");

            migrationBuilder.DropTable(
                name: "BankaHesaplari");

            migrationBuilder.DropTable(
                name: "KasaSandiklari");

            migrationBuilder.DropTable(
                name: "OdemeYontemleri");

            migrationBuilder.DropTable(
                name: "YedekParcaKategorileri");

            migrationBuilder.DropTable(
                name: "Departmanlar");

            migrationBuilder.DropTable(
                name: "GiderKategorileri");

            migrationBuilder.DropTable(
                name: "BakimKategorileri");

            migrationBuilder.DropTable(
                name: "OrtakAlanlar");

            migrationBuilder.DropTable(
                name: "Sakinler");

            migrationBuilder.DropTable(
                name: "Tedarikciler");

            migrationBuilder.DropTable(
                name: "AidatKategorileri");

            migrationBuilder.DropTable(
                name: "Birimler");

            migrationBuilder.DropTable(
                name: "MaliYillar");

            migrationBuilder.DropTable(
                name: "Kullanicilar");

            migrationBuilder.DropTable(
                name: "BirimTipleri");

            migrationBuilder.DropTable(
                name: "Bloklar");

            migrationBuilder.DropTable(
                name: "Etaplar");

            migrationBuilder.DropTable(
                name: "Siteler");

            migrationBuilder.DropTable(
                name: "Mahalleler");

            migrationBuilder.DropTable(
                name: "Ilceler");

            migrationBuilder.DropTable(
                name: "Sehirler");

            migrationBuilder.DropTable(
                name: "Ulkeler");
        }
    }
}
