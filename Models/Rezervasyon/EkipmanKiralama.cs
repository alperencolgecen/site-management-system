using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Models.Rezervasyon;

public class EkipmanKiralama : BaseEntityNoSoftDelete
{
    public int EkipmanId { get; set; }
    public int SakinId { get; set; }
    public DateTime KiralamaBaslangic { get; set; }
    public DateTime KiralamaBitis { get; set; }
    public DateTime? GercekIadeTarihi { get; set; }
    public decimal OdenenUcret { get; set; }
    public decimal? OdenenDepozito { get; set; }
    public decimal? IadeEdilenDepozito { get; set; }
    public int? OdemeId { get; set; }

    // Navigation
    public EkipmanKatalog? Ekipman { get; set; }
    public Sakin? Sakin { get; set; }
    public Odeme? Odeme { get; set; }
}
