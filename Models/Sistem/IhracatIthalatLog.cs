using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Sistem;

public class IhracatIthalatLog : BaseEntityNoSoftDelete
{
    public int? KullaniciId { get; set; }
    public string IslemTipi { get; set; } = string.Empty;
    public string? DosyaAdi { get; set; }
    public string Durum { get; set; } = "tamamlandi";
    public DateTime IslemZamani { get; set; } = DateTime.Now;
    public string? HataDetayi { get; set; }

    // Navigation
    public Kullanici? Kullanici { get; set; }
}
