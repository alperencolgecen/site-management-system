using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Enerji;

public class JeneratorLog : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public decimal CalismaSuresi { get; set; }
    public DateTime? BaslangicZamani { get; set; }
    public DateTime? BitisZamani { get; set; }
    public decimal? YakitTuketimLitre { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
}
