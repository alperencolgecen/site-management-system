using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class VergiTanim : BaseEntityNoSoftDelete
{
    public string VergiAdi { get; set; } = string.Empty;
    public decimal VergiOrani { get; set; }
    public bool GeriAlinabilirMi { get; set; } = false;
}
