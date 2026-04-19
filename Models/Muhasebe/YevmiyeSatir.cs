using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class YevmiyeSatir : BaseEntityNoSoftDelete
{
    public int YevmiyeFisId { get; set; }
    public int HesapId { get; set; }
    public decimal Borc { get; set; } = 0;
    public decimal Alacak { get; set; } = 0;
    public string? Aciklama { get; set; }

    // Navigation
    public YevmiyeFis? YevmiyeFis { get; set; }
    public HesapPlan? Hesap { get; set; }
}
