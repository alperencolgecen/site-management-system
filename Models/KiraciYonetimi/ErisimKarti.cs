using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.KiraciYonetimi;

public class ErisimKarti : BaseEntity
{
    public int SakinId { get; set; }
    public string KartUID { get; set; } = string.Empty;
    public string KartTipi { get; set; } = string.Empty;
    public DateTime GecerlilikBaslangic { get; set; }
    public DateTime? GecerlilikBitis { get; set; }
    public bool EngelliMi { get; set; } = false;
    public string? EngellemeSebebi { get; set; }

    // Navigation
    public Sakin? Sakin { get; set; }
}
