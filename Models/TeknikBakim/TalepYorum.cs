using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class TalepYorum : BaseEntityNoSoftDelete
{
    public int TalepId { get; set; }
    public int KullaniciId { get; set; }
    public string Yorum { get; set; } = string.Empty;
    public string? EkDosyaUrl { get; set; }
    public bool DahiliMi { get; set; } = false;
    public DateTime YorumZamani { get; set; } = DateTime.Now;

    // Navigation
    public BakimTalep? Talep { get; set; }
    public Kullanici? Kullanici { get; set; }
}
