using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class Fatura : BaseEntity
{
    public int SiteId { get; set; }
    public int? TedarikciId { get; set; }
    public string FaturaNo { get; set; } = string.Empty;
    public DateTime FaturaTarihi { get; set; }
    public DateTime? SonOdemeTarihi { get; set; }
    public int? GiderKategoriId { get; set; }
    public decimal AraToplam { get; set; }
    public decimal VergiTutari { get; set; }
    public decimal GenelToplam { get; set; }
    public string ParaBirimi { get; set; } = "TRY";
    public string Durum { get; set; } = "beklemede";
    public DateTime? OdemeTarihi { get; set; }
    public int? OnaylayanKullaniciId { get; set; }
    public string? DosyaUrl { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Tedarikci? Tedarikci { get; set; }
    public GiderKategori? GiderKategori { get; set; }
    public Kullanici? OnaylayanKullanici { get; set; }
}
