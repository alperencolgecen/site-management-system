using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Rezervasyon;

public class EkipmanKatalog : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public int? TesisId { get; set; }
    public string EkipmanAdi { get; set; } = string.Empty;
    public decimal GunlukKiralamaUcreti { get; set; }
    public int MevcutAdet { get; set; }
    public decimal? GerekliDepozito { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
    public Tesis? Tesis { get; set; }
}
