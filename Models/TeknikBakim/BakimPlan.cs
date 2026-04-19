using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class BakimPlan : BaseEntity
{
    public int SiteId { get; set; }
    public int? OrtakAlanId { get; set; }
    public int? DemirbasId { get; set; }
    public string PlanAdi { get; set; } = string.Empty;
    public string? EkipmanTipi { get; set; }
    public string FrekansTipi { get; set; } = string.Empty;
    public short FrekansAraligi { get; set; }
    public DateTime? SonYapilmaTarihi { get; set; }
    public DateTime? BirSonrakiTarih { get; set; }
    public int? AtananTedarikci { get; set; }
    public decimal? TahminiMaliyet { get; set; }
    public string? KontrolListesi { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
    public OrtakAlan? OrtakAlan { get; set; }
    public Demirbas? Demirbas { get; set; }
    public Tedarikci? Tedarikci { get; set; }
}
