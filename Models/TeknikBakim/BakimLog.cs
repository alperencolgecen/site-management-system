using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class BakimLog : BaseEntityNoSoftDelete
{
    public int PlanId { get; set; }
    public int? YapanKullaniciId { get; set; }
    public int? TedarikciId { get; set; }
    public DateTime YapilmaTarihi { get; set; }
    public int? SureDakika { get; set; }
    public decimal? GerceklesenMaliyet { get; set; }
    public string Sonuc { get; set; } = "tamamlandi";
    public string? Notlar { get; set; }
    public string? EkDosyaUrl { get; set; }

    // Navigation
    public BakimPlan? Plan { get; set; }
    public Kullanici? YapanKullanici { get; set; }
    public Tedarikci? Tedarikci { get; set; }
}
