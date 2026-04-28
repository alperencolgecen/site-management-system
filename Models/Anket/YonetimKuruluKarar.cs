using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Anket;

public class YonetimKuruluKarar : BaseEntityNoSoftDelete
{
    public int ToplantiId { get; set; }
    public int SiteId { get; set; }
    public string? KararNo { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string? Aciklama { get; set; }
    public string Durum { get; set; } = "beklemede";
    public short OyVerenler { get; set; }
    public short KarsiOyVerenler { get; set; }
    public DateTime? UygulamaTarihi { get; set; }
    public string? DosyaUrl { get; set; }

    // Navigation
    public YonetimKuruluToplanti? Toplanti { get; set; }
    public Site? Site { get; set; }
}
