using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class BakimKategori : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string KategoriAdi { get; set; } = string.Empty;
    public int? UstId { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public BakimKategori? UstKategori { get; set; }
    public ICollection<BakimKategori> AltKategoriler { get; set; } = new List<BakimKategori>();
}
