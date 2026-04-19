using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.KullaniciYetki;

public class RolYetki : BaseEntityNoSoftDelete
{
    public int RolId { get; set; }
    public int YetkiId { get; set; }

    // Navigation
    public Rol? Rol { get; set; }
    public Yetki? Yetki { get; set; }
}
