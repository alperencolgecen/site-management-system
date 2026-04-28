using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class AidatKategori : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string KategoriAdi { get; set; } = string.Empty;
    public string? Kod { get; set; }
    public bool TekrarlayanMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
}
