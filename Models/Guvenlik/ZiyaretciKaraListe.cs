using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class ZiyaretciKaraListe : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string? KimlikNo { get; set; }
    public string? Plaka { get; set; }
    public string TamAd { get; set; } = string.Empty;
    public string Sebep { get; set; } = string.Empty;
    public int EkleyenKullaniciId { get; set; }
    public DateTime? GecerlilikTarihi { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Kullanici? EkleyenKullanici { get; set; }
}
