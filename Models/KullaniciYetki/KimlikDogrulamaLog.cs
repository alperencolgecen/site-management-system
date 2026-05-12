using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.KullaniciYetki;

public class KimlikDogrulamaLog : BaseEntityNoSoftDelete
{
    public int? KullaniciId { get; set; }
    public string OlayTipi { get; set; } = string.Empty;
    public string? IpAdresi { get; set; }
    public bool BasariliMi { get; set; }
    public string? BasarisizlikSebebi { get; set; }
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.Now;

    // Navigation
    public Kullanici? Kullanici { get; set; }
}
