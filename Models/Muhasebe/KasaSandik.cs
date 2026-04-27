using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class KasaSandik : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string KasaAdi { get; set; } = string.Empty;
    public int SorumluKullaniciId { get; set; }
    public decimal MevcutBakiye { get; set; } = 0;
    public string ParaBirimiKodu { get; set; } = "TRY";
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
    public Kullanici? SorumluKullanici { get; set; }
}
