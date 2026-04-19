using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class IndirimKural : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string KuralAdi { get; set; } = string.Empty;
    public decimal GecikmeFaizOraniAylik { get; set; }
    public decimal ErkenOdemeIndirimOrani { get; set; }
    public int HosgöruSuresiGun { get; set; }

    // Navigation
    public Site? Site { get; set; }
}
