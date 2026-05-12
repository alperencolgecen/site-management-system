using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class Personel : BaseEntity
{
    public int KullaniciId { get; set; }
    public int SiteId { get; set; }
    public int? DepartmanId { get; set; }
    public string? PersonelNumarasi { get; set; }
    public string? Unvan { get; set; }
    public string? Departman { get; set; }
    public string IstihdamTipi { get; set; } = "tam_zamanli";
    public DateTime IseBaslamaTarihi { get; set; }
    public DateTime? AyrilmaTarihi { get; set; }
    public decimal? Maas { get; set; }
    public string? MaasParaBirimi { get; set; }
    public string? TCKimlikNo { get; set; }
    public string? IBAN { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Kullanici? Kullanici { get; set; }
    public Site? Site { get; set; }
    public Departman? DepartmanNavigation { get; set; }
}
