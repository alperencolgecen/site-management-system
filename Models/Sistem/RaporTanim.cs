using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Sistem;

public class RaporTanim : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string RaporAdi { get; set; } = string.Empty;
    public string? SorguTanimi { get; set; }
    public string? ZamanlamaCron { get; set; }
    public string CiktiFormati { get; set; } = "PDF";

    // Navigation
    public Site? Site { get; set; }
}
