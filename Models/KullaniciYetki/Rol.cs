using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.KullaniciYetki;

public class Rol : BaseEntityNoSoftDelete
{
    public string RolAdi { get; set; } = string.Empty;
    public string? Aciklama { get; set; }
    public int? YetkiSeviyesi { get; set; }
    public bool SistemRolumu { get; set; } = false;

    // Navigation
    public ICollection<RolYetki> RolYetkileri { get; set; } = new List<RolYetki>();
    public ICollection<KullaniciRol> KullaniciRolleri { get; set; } = new List<KullaniciRol>();
}
