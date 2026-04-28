using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Operasyonel;

public class BelgeSablon : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string SablonAdi { get; set; } = string.Empty;
    public string? SablonTipi { get; set; }
    public string SablonDosyaUrl { get; set; } = string.Empty;
    public string? Degiskenler { get; set; }

    // Navigation
    public Site? Site { get; set; }
}
