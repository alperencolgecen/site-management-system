using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class OdemePlan : BaseEntityNoSoftDelete
{
    public int SakinId { get; set; }
    public decimal ToplamTutar { get; set; }
    public decimal FaizOrani { get; set; }
    public string? Durum { get; set; }

    // Navigation
    public Sakin? Sakin { get; set; }
}
