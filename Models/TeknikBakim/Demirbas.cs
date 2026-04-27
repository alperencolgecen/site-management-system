using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class Demirbas : BaseEntity
{
    public int SiteId { get; set; }
    public int? OrtakAlanId { get; set; }
    public string DemirbasAdi { get; set; } = string.Empty;
    public string? Kategori { get; set; }
    public string? SeriNumarasi { get; set; }
    public string? Marka { get; set; }
    public string? Model { get; set; }
    public DateTime? SatinAlmaTarihi { get; set; }
    public decimal? SatinAlmaFiyati { get; set; }
    public DateTime? GarantiBitisTarihi { get; set; }
    public string? MevcutKonum { get; set; }
    public decimal? AmortismanOrani { get; set; }
    public decimal? DefterDegeri { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public OrtakAlan? OrtakAlan { get; set; }
}
