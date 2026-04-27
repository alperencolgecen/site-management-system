using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class MaliYil : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public short Yil { get; set; }
    public DateTime BaslangicTarihi { get; set; }
    public DateTime BitisTarihi { get; set; }
    public bool KapandiMi { get; set; } = false;
    public DateTime? KapanmaZamani { get; set; }
    public int? KapatanKullaniciId { get; set; }

    // Navigation
    public Site? Site { get; set; }
}
