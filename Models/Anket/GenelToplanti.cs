using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Anket;

public class GenelToplanti : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string ToplantiTipi { get; set; } = "olagan";
    public DateTime ToplantiTarihi { get; set; }
    public string? Konum { get; set; }
    public string? Gundem { get; set; }
    public int ToplamBirim { get; set; }
    public int KatilanBirim { get; set; }
    public bool NisapKarsilandiMi { get; set; } = false;
    public string? TutanakDosyaUrl { get; set; }
    public string Durum { get; set; } = "planlandi";

    // Navigation
    public Site? Site { get; set; }
    public ICollection<ToplantiKarar> Kararlar { get; set; } = new List<ToplantiKarar>();
}
