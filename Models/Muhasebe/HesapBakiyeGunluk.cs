using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class HesapBakiyeGunluk : BaseEntityNoSoftDelete
{
    public int HesapId { get; set; }
    public DateTime BakiyeTarihi { get; set; }
    public decimal BorcTutar { get; set; }
    public decimal AlacakTutar { get; set; }
    public decimal KapanisBakiyesi { get; set; }

    // Navigation
    public HesapPlan? Hesap { get; set; }
}
