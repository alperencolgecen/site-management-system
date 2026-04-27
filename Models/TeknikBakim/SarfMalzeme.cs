using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class SarfMalzeme : BaseEntity
{
    public int SiteId { get; set; }
    public string MalzemeAdi { get; set; } = string.Empty;
    public string? Birim { get; set; }
    public decimal MevcutStok { get; set; } = 0;
    public decimal MinimumStok { get; set; } = 0;
    public decimal? BirimFiyat { get; set; }
    public string? DepolamaKonumu { get; set; }
    public int? TedarikciId { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Tedarikci? Tedarikci { get; set; }
}
