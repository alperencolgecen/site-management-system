using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.KullaniciYetki;

public class IpBeyazListe : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string IpAdresi { get; set; } = string.Empty;
    public string? Aciklama { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
}
