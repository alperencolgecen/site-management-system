using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class GecikmeFaizKural : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public int? AidatKategoriId { get; set; }
    public decimal GunlukOranYuzde { get; set; }
    public int HosgöruGunleri { get; set; }
    public bool BileşikFaizMi { get; set; } = false;
    public DateTime YururluktenDate { get; set; }
    public DateTime? YururlugeDate { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public AidatKategori? AidatKategori { get; set; }
}
