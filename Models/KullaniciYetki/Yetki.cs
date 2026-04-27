using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.KullaniciYetki;

public class Yetki : BaseEntityNoSoftDelete
{
    public string Modul { get; set; } = string.Empty;
    public string Eylem { get; set; } = string.Empty;
    public string Kaynak { get; set; } = string.Empty;
    public string? Aciklama { get; set; }

    // Navigation
    public ICollection<RolYetki> RolYetkileri { get; set; } = new List<RolYetki>();
}
