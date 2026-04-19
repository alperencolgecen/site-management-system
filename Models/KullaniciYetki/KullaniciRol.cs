using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.KullaniciYetki;

public class KullaniciRol : BaseEntityNoSoftDelete
{
    public int KullaniciId { get; set; }
    public int RolId { get; set; }
    public int? SiteId { get; set; }
    public int? VerenKullaniciId { get; set; }
    public DateTime? SonGecerlilikTarihi { get; set; }

    // Navigation
    public Kullanici? Kullanici { get; set; }
    public Rol? Rol { get; set; }
    public Site? Site { get; set; }
}
