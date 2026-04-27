using Microsoft.EntityFrameworkCore;
using SiteYonetimSistemi.API.Models.AkilliBina;
using SiteYonetimSistemi.API.Models.Anket;
using SiteYonetimSistemi.API.Models.Auth;
using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Cografya;
using SiteYonetimSistemi.API.Models.Enerji;
using SiteYonetimSistemi.API.Models.Guvenlik;
using SiteYonetimSistemi.API.Models.Iletisim;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Models.Muhasebe;
using SiteYonetimSistemi.API.Models.Operasyonel;
using SiteYonetimSistemi.API.Models.Rezervasyon;
using SiteYonetimSistemi.API.Models.Sistem;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.TeknikBakim;
using System.Reflection;

namespace SiteYonetimSistemi.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    #region DbSets

    // Cografya
    public DbSet<Ulke> Ulkeler { get; set; }
    public DbSet<Sehir> Sehirler { get; set; }
    public DbSet<Ilce> Ilceler { get; set; }
    public DbSet<Mahalle> Mahalleler { get; set; }

    // Kullanici Yetki
    public DbSet<Kullanici> Kullanicilar { get; set; }
    public DbSet<Rol> Roller { get; set; }
    public DbSet<Yetki> Yetkiler { get; set; }
    public DbSet<RolYetki> RolYetkileri { get; set; }
    public DbSet<KullaniciRol> KullaniciRolleri { get; set; }
    public DbSet<KimlikDogrulamaLog> KimlikDogrulamaLoglari { get; set; }
    public DbSet<IpBeyazListe> IpBeyazListeleri { get; set; }
    public DbSet<KullaniciRiza> KullaniciRizalari { get; set; }
    public DbSet<VeriSaklamaPolitika> VeriSaklamaPolitikalari { get; set; }
    public DbSet<KisiselVeriTalep> KisiselVeriTalepleri { get; set; }
    public DbSet<RefreshToken> RefreshTokenlar { get; set; }

    // Site Yapisi
    public DbSet<Site> Siteler { get; set; }
    public DbSet<Etap> Etaplar { get; set; }
    public DbSet<Blok> Bloklar { get; set; }
    public DbSet<BirimTipi> BirimTipleri { get; set; }
    public DbSet<Birim> Birimler { get; set; }
    public DbSet<OrtakAlan> OrtakAlanlar { get; set; }
    public DbSet<OtoparkAlani> OtoparkAlanlari { get; set; }
    public DbSet<Depo> Depolar { get; set; }
    public DbSet<KatPlan> KatPlanlari { get; set; }

    // Kiraci Yonetimi
    public DbSet<Sakin> Sakinler { get; set; }
    public DbSet<MulkIyesi> MulkIyeleri { get; set; }
    public DbSet<Kiralama> Kiralamalar { get; set; }
    public DbSet<TasinmaKayit> TasinmaKayitlari { get; set; }
    public DbSet<AileUyesi> AileUyeleri { get; set; }
    public DbSet<Arac> Araclar { get; set; }
    public DbSet<ErisimKarti> ErisimKartlari { get; set; }
    public DbSet<EvcilHayvan> EvcilHayvanlar { get; set; }

    // Muhasebe
    public DbSet<HesapPlan> HesapPlanlari { get; set; }
    public DbSet<MaliYil> MaliYillar { get; set; }
    public DbSet<AidatKategori> AidatKategorileri { get; set; }
    public DbSet<AidatTahakkuk> AidatTahakkuklari { get; set; }
    public DbSet<OdemeYontemi> OdemeYontemleri { get; set; }
    public DbSet<BankaHesap> BankaHesaplari { get; set; }
    public DbSet<KasaSandik> KasaSandiklari { get; set; }
    public DbSet<Odeme> Odemeler { get; set; }
    public DbSet<Tedarikci> Tedarikciler { get; set; }
    public DbSet<TedarikciSozlesme> TedarikciSozlesmeleri { get; set; }
    public DbSet<GiderKategori> GiderKategorileri { get; set; }
    public DbSet<Fatura> Faturalar { get; set; }
    public DbSet<FaturaOdeme> FaturaOdemeleri { get; set; }
    public DbSet<Gider> Giderler { get; set; }
    public DbSet<GiderDagitim> GiderDagitimlari { get; set; }
    public DbSet<BankaIslem> BankaIslemleri { get; set; }
    public DbSet<KasaIslem> KasaIslemleri { get; set; }
    public DbSet<YevmiyeFis> YevmiyeFisleri { get; set; }
    public DbSet<YevmiyeSatir> YevmiyeSatirlari { get; set; }
    public DbSet<ButcePlan> ButcePlanlari { get; set; }
    public DbSet<VergiTanim> VergiTanimlari { get; set; }
    public DbSet<IndirimKural> IndirimKurallari { get; set; }
    public DbSet<GecikmeFaizKural> GecikmeFaizKurallari { get; set; }
    public DbSet<GecikmeFaizTahakkuk> GecikmeFaizTahakkuklari { get; set; }
    public DbSet<Avukat> Avukatlar { get; set; }
    public DbSet<HukukiTakip> HukukiTakipler { get; set; }
    public DbSet<IcraDosya> IcraDosyalari { get; set; }
    public DbSet<HukukiIhtar> HukukiIhtarlar { get; set; }
    public DbSet<BorcTakip> BorcTakipleri { get; set; }
    public DbSet<BorcTaksitlendirme> BorcTaksitlendirmeleri { get; set; }
    public DbSet<OdemePlan> OdemePlanlari { get; set; }
    public DbSet<HesapBakiyeGunluk> HesapBakiyeGunlukleri { get; set; }

    // Guvenlik
    public DbSet<Departman> Departmanlar { get; set; }
    public DbSet<Personel> Personeller { get; set; }
    public DbSet<Vardiya> Vardiyalar { get; set; }
    public DbSet<PersonelProgram> PersonelProgramlari { get; set; }
    public DbSet<YoklamaKayit> YoklamaKayitlari { get; set; }
    public DbSet<IzinTalep> IzinTalepleri { get; set; }
    public DbSet<GirisKapi> GirisKapilari { get; set; }
    public DbSet<GirisKayit> GirisKayitlari { get; set; }
    public DbSet<PlakaTanimaOlay> PlakaTanimaOlaylari { get; set; }
    public DbSet<ZiyaretciKayit> ZiyaretciKayitlari { get; set; }
    public DbSet<Misafir> Misafirler { get; set; }
    public DbSet<ZiyaretciKaraListe> ZiyaretciKaraListeleri { get; set; }
    public DbSet<DevriyeRota> DevriyeRotalari { get; set; }
    public DbSet<DevriyeLog> DevriyeLoglari { get; set; }
    public DbSet<VardiyaDevirLog> VardiyaDevirLoglari { get; set; }

    // Teknik Bakim
    public DbSet<Demirbas> Demirbaslar { get; set; }
    public DbSet<BakimKategori> BakimKategorileri { get; set; }
    public DbSet<BakimTalep> BakimTalepleri { get; set; }
    public DbSet<TalepYorum> TalepYorumlari { get; set; }
    public DbSet<IsEmri> IsEmirleri { get; set; }
    public DbSet<IsEmriParca> IsEmriParcalari { get; set; }
    public DbSet<BakimPlan> BakimPlanlari { get; set; }
    public DbSet<BakimLog> BakimLoglari { get; set; }
    public DbSet<YedekParcaKategori> YedekParcaKategorileri { get; set; }
    public DbSet<YedekParca> YedekParcalar { get; set; }
    public DbSet<YedekParcaIslem> YedekParcaIslemleri { get; set; }
    public DbSet<SarfMalzeme> SarfMalzemeler { get; set; }
    public DbSet<SarfMalzemeIslem> SarfMalzemeIslemleri { get; set; }
    public DbSet<SLATanim> SLATanimlari { get; set; }
    public DbSet<CihazBakimLog> CihazBakimLoglari { get; set; }

    // Enerji
    public DbSet<EnerjiSayac> EnerjiSayaclari { get; set; }
    public DbSet<SayacOkum> SayacOkumlari { get; set; }
    public DbSet<EnerjiFiyat> EnerjiFiyatlari { get; set; }
    public DbSet<JeneratorLog> JeneratorLoglari { get; set; }

    // Akilli Bina
    public DbSet<IOTCihaz> IOTCihazlar { get; set; }
    public DbSet<IOTUyari> IOTUyarilar { get; set; }
    public DbSet<IOTCihazLog> IOTCihazLoglari { get; set; }

    // Rezervasyon
    public DbSet<Tesis> Tesisler { get; set; }
    public DbSet<SiteYonetimSistemi.API.Models.Rezervasyon.Rezervasyon> Rezervasyonlar { get; set; }
    public DbSet<UyelikPaket> UyelikPaketleri { get; set; }
    public DbSet<TesisUyelik> TesisUyelikleri { get; set; }
    public DbSet<EkipmanKatalog> EkipmanKataloglari { get; set; }
    public DbSet<EkipmanKiralama> EkipmanKiralamalar { get; set; }

    // Iletisim
    public DbSet<Duyuru> Duyurular { get; set; }
    public DbSet<DuyuruOkumaKayit> DuyuruOkumaKayitlari { get; set; }
    public DbSet<Mesaj> Mesajlar { get; set; }
    public DbSet<BildirimSablon> BildirimSablonlari { get; set; }
    public DbSet<BildirimLog> BildirimLoglari { get; set; }
    public DbSet<Bulten> Bultenler { get; set; }

    // Anket
    public DbSet<OylamaSistem> OylamaSistemleri { get; set; }
    public DbSet<OylamaSecenek> OylamaSecenekleri { get; set; }
    public DbSet<Oylama> Oylar { get; set; }
    public DbSet<AnketModel> Anketler { get; set; }
    public DbSet<AnketSoru> AnketSorulari { get; set; }
    public DbSet<AnketCevap> AnketCevaplari { get; set; }
    public DbSet<AnketGeriBildirim> AnketGeriBildirimleri { get; set; }
    public DbSet<GenelToplanti> GenelToplantilar { get; set; }
    public DbSet<ToplantiKarar> ToplantiKararlari { get; set; }
    public DbSet<YonetimKuruluToplanti> YonetimKuruluToplantilari { get; set; }
    public DbSet<YonetimKuruluKarar> YonetimKuruluKararlari { get; set; }

    // Operasyonel
    public DbSet<KargoTeslimat> KargoTeslimatlari { get; set; }
    public DbSet<AnahtarLog> AnahtarLoglari { get; set; }
    public DbSet<KayipBuluntu> KayipBuluntular { get; set; }
    public DbSet<Olay> Olaylar { get; set; }
    public DbSet<HizmetSaglayici> HizmetSaglayicilar { get; set; }
    public DbSet<YardimMasasiMakale> YardimMasasiMakaleleri { get; set; }
    public DbSet<SSS> SSSler { get; set; }
    public DbSet<SosyalEtkinlik> SosyalEtkinlikler { get; set; }
    public DbSet<EtkinlikKatilimci> EtkinlikKatilimcilar { get; set; }
    public DbSet<BelgeKasasi> BelgeKasalari { get; set; }
    public DbSet<BelgeSablon> BelgeSablonlari { get; set; }
    public DbSet<EpostaSablon> EpostaSablonlari { get; set; }

    // Sistem
    public DbSet<SistemAyar> SistemAyarlari { get; set; }
    public DbSet<DenetimLog> DenetimLoglari { get; set; }
    public DbSet<ApiAnahtar> ApiAnahtarlari { get; set; }
    public DbSet<ApiEntegrasyon> ApiEntegrasyonlari { get; set; }
    public DbSet<EntegrasyonLog> EntegrasyonLoglari { get; set; }
    public DbSet<RaporTanim> RaporTanimlari { get; set; }
    public DbSet<IhracatIthalatLog> IhracatIthalatLoglari { get; set; }
    public DbSet<YedeklemeLog> YedeklemeLoglari { get; set; }
    public DbSet<SistemSaglikLog> SistemSaglikLoglari { get; set; }

    #endregion

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        
        // IEntityTypeConfiguration sınıflarını otomatik uygula
        modelBuilder.ApplyConfigurationsFromAssembly(Assembly.GetExecutingAssembly());

        // Composite PK ayarları
        modelBuilder.Entity<DuyuruOkumaKayit>().HasKey(x => new { x.DuyuruId, x.KullaniciId });
        modelBuilder.Entity<EtkinlikKatilimci>().HasKey(x => new { x.EtkinlikId, x.SakinId });
        modelBuilder.Entity<RolYetki>().HasKey(x => new { x.RolId, x.YetkiId });
        modelBuilder.Entity<KullaniciRol>().HasKey(x => new { x.KullaniciId, x.RolId });
        modelBuilder.Entity<SayacOkum>().HasKey(x => new { x.EnerjiSayacId, x.OkumaTarihi });
        
        // Soft delete global query filter — sadece BaseEntity'den türeyen sınıflar için
        foreach (var entityType in modelBuilder.Model.GetEntityTypes())
        {
            if (typeof(BaseEntity).IsAssignableFrom(entityType.ClrType))
            {
                var method = typeof(AppDbContext)
                    .GetMethod(nameof(SetSoftDeleteFilter),
                        System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Static)!
                    .MakeGenericMethod(entityType.ClrType);
                method.Invoke(null, new object[] { modelBuilder });
            }
        }

        // Tüm foreign key ilişkilerinde cascade delete'i devre dışı bırak
        foreach (var entityType in modelBuilder.Model.GetEntityTypes())
        {
            foreach (var foreignKey in entityType.GetForeignKeys())
            {
                foreignKey.DeleteBehavior = DeleteBehavior.NoAction;
            }
        }
    }

    private static void SetSoftDeleteFilter<T>(ModelBuilder modelBuilder) where T : BaseEntity
    {
        modelBuilder.Entity<T>().HasQueryFilter(e => !e.SilindiMi);
    }
    
    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        var entries = ChangeTracker.Entries();

        foreach (var entry in entries)
        {
            if (entry.State == EntityState.Added)
            {
                if (entry.Entity is BaseEntity baseEntity)
                {
                    baseEntity.OlusturulmaTarihi = DateTime.Now;
                    baseEntity.SilindiMi = false;
                }
                else 
                {
                    var olusturulmaProp = entry.Entity.GetType().GetProperty("OlusturulmaTarihi");
                    if (olusturulmaProp != null && olusturulmaProp.CanWrite)
                    {
                        entry.Property("OlusturulmaTarihi").CurrentValue = DateTime.Now;
                    }
                }
            }

            if (entry.State == EntityState.Modified)
            {
                if (entry.Entity is BaseEntity baseEntity)
                {
                    baseEntity.GuncellemeTarihi = DateTime.Now;
                }
                else 
                {
                    var guncellemeProp = entry.Entity.GetType().GetProperty("GuncellemeTarihi");
                    if (guncellemeProp != null && guncellemeProp.CanWrite)
                    {
                        entry.Property("GuncellemeTarihi").CurrentValue = DateTime.Now;
                    }
                }
            }

            if (entry.State == EntityState.Deleted)
            {
                if (entry.Entity is BaseEntity baseEntity)
                {
                    entry.State = EntityState.Modified;
                    baseEntity.SilindiMi = true;
                    baseEntity.GuncellemeTarihi = DateTime.Now;
                }
            }
        }

        return base.SaveChangesAsync(cancellationToken);
    }
}
