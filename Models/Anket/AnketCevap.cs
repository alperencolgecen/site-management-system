using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Models.Anket;

public class AnketCevap : BaseEntityNoSoftDelete
{
    public int AnketId { get; set; }
    public int SoruId { get; set; }
    public int? SakinId { get; set; }
    public int? BirimId { get; set; }
    public string? CevapMetni { get; set; }
    public string? CevapSecenekleri { get; set; }
    public DateTime GonderilmeZamani { get; set; } = DateTime.Now;

    // Navigation
    public AnketModel? Anket { get; set; }
    public AnketSoru? Soru { get; set; }
    public Sakin? Sakin { get; set; }
    public Birim? Birim { get; set; }
}
