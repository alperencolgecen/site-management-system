using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.SiteYapisi;

public class BirimTipi : BaseEntityNoSoftDelete
{
    public string Kod { get; set; } = string.Empty;
    public string Etiket { get; set; } = string.Empty;

    // Navigation
    public ICollection<Birim> Birimler { get; set; } = new List<Birim>();
}
