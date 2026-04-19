using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class GiderKategori : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string KategoriAdi { get; set; } = string.Empty;
    public int? UstId { get; set; }
    public string? Kod { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public GiderKategori? UstKategori { get; set; }
    public ICollection<GiderKategori> AltKategoriler { get; set; } = new List<GiderKategori>();
}
