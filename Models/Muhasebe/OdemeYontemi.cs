using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class OdemeYontemi : BaseEntityNoSoftDelete
{
    public string Kod { get; set; } = string.Empty;
    public string Etiket { get; set; } = string.Empty;
    public decimal IslemUcretOrani { get; set; } = 0;
}
