using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class Gider : BaseEntity
{
    public int SiteId { get; set; }
    public int GiderKategoriId { get; set; }
    public int? TedarikciId { get; set; }
    public int? FaturaId { get; set; }
    public string Aciklama { get; set; } = string.Empty;
    public decimal Tutar { get; set; }
    public string ParaBirimi { get; set; } = "TRY";
    public DateTime GiderTarihi { get; set; }
    public int? OnaylayanKullaniciId { get; set; }
    public string? DosyaUrl { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public GiderKategori? GiderKategori { get; set; }
    public Tedarikci? Tedarikci { get; set; }
    public Fatura? Fatura { get; set; }
    public Kullanici? OnaylayanKullanici { get; set; }
}
