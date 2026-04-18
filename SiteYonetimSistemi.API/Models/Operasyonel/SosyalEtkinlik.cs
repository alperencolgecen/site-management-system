using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Operasyonel;

public class SosyalEtkinlik : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string EtkinlikAdi { get; set; } = string.Empty;
    public DateTime EtkinlikTarihi { get; set; }
    public string? Konum { get; set; }
    public string? Aciklama { get; set; }
    public int? Kapasite { get; set; }
    public bool UcretliMi { get; set; } = false;
    public decimal? Ucret { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public ICollection<EtkinlikKatilimci> Katilimcilar { get; set; } = new List<EtkinlikKatilimci>();
}
