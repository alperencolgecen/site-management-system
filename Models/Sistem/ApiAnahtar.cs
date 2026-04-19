using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Sistem;

public class ApiAnahtar : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string AnahtarAdi { get; set; } = string.Empty;
    public string HashlenmisAnahtar { get; set; } = string.Empty;
    public string? Yetkiler { get; set; }
    public DateTime? SonKullanmaTarihi { get; set; }
    public int? OlusturanKullaniciId { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
    public Kullanici? OlusturanKullanici { get; set; }
}
