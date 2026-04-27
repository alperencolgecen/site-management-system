using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class Avukat : BaseEntity
{
    public int SiteId { get; set; }
    public string? BaroNo { get; set; }
    public string? SirketAdi { get; set; }
    public string Ad { get; set; } = string.Empty;
    public string Soyad { get; set; } = string.Empty;
    public string? Telefon { get; set; }
    public string? Eposta { get; set; }
    public string? UzmanlikAlani { get; set; }
    public decimal? SaatlikUcret { get; set; }
    public decimal? VekaletUcreti { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
}
