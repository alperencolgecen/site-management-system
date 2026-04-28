using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Sistem;

public class DenetimLog : BaseEntityNoSoftDelete
{
    public int? SiteId { get; set; }
    public int? KullaniciId { get; set; }
    public string Eylem { get; set; } = string.Empty;
    public string VarlikAd { get; set; } = string.Empty;
    public string? VarlikId { get; set; }
    public string? EskiDegerler { get; set; }
    public string? YeniDegerler { get; set; }
    public string? DegisenAlanlar { get; set; }
    public string? IpAdresi { get; set; }
    public DateTime ZamanDamgasi { get; set; } = DateTime.Now;

    // Navigation
    public Site? Site { get; set; }
    public Kullanici? Kullanici { get; set; }
}
