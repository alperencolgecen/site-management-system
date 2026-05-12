using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class CihazBakimLog : BaseEntityNoSoftDelete
{
    public int DemirbasId { get; set; }
    public string? BakimTipi { get; set; }
    public DateTime YapilmaZamani { get; set; }
    public string? TeknisyenAd { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Demirbas? Demirbas { get; set; }
}
