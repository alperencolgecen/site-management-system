using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class ButcePlan : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public int MaliYilId { get; set; }
    public int? GiderKategoriId { get; set; }
    public int? HesapId { get; set; }
    public decimal PlanlananTutar { get; set; }
    public decimal GerceklesenTutar { get; set; } = 0;
    public string? AylikButceTutarlari { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public MaliYil? MaliYil { get; set; }
    public GiderKategori? GiderKategori { get; set; }
    public HesapPlan? Hesap { get; set; }
}
