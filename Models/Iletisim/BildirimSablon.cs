using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Iletisim;

public class BildirimSablon : BaseEntityNoSoftDelete
{
    public int? SiteId { get; set; }
    public string SablonAdi { get; set; } = string.Empty;
    public string Kanal { get; set; } = string.Empty;
    public string OlayTipi { get; set; } = string.Empty;
    public string? Konu { get; set; }
    public string GovdeSablon { get; set; } = string.Empty;
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
}
