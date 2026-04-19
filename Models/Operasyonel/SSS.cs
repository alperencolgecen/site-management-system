using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Operasyonel;

public class SSS : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string Soru { get; set; } = string.Empty;
    public string Cevap { get; set; } = string.Empty;
    public int SiraNo { get; set; }

    // Navigation
    public Site? Site { get; set; }
}
