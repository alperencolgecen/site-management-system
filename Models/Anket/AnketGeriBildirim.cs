using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Anket;

public class AnketGeriBildirim : BaseEntityNoSoftDelete
{
    public int AnketId { get; set; }
    public int KullaniciId { get; set; }
    public string? GeriBildirimNotu { get; set; }
    public decimal? DuyguSkoru { get; set; }

    // Navigation
    public AnketModel? Anket { get; set; }
    public Kullanici? Kullanici { get; set; }
}
