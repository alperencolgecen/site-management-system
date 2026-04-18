using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Anket;

public class YonetimKuruluToplanti : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public DateTime ToplantiTarihi { get; set; }
    public string? Konum { get; set; }
    public string? Gundem { get; set; }
    public bool NisapKarsilandiMi { get; set; } = false;
    public string? TutanakUrl { get; set; }
    public string? Durum { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public ICollection<YonetimKuruluKarar> Kararlar { get; set; } = new List<YonetimKuruluKarar>();
}
