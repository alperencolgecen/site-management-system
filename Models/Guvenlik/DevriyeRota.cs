using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class DevriyeRota : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string RotAdi { get; set; } = string.Empty;
    public string? KontrolNoktalari { get; set; }
    public string VardiyaTipi { get; set; } = "tumu";
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
}
