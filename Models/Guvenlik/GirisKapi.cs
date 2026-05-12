using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class GirisKapi : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string KapiAdi { get; set; } = string.Empty;
    public string KapiTipi { get; set; } = "arac";
    public string? KameraIp { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
}
