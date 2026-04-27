using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class HukukiIhtar : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public int BirimId { get; set; }
    public int SakinId { get; set; }
    public int? AvukatId { get; set; }
    public string? IhtarTipi { get; set; }
    public DateTime GondermeTarihi { get; set; }
    public decimal BorcTutari { get; set; }
    public string? Durum { get; set; }
    public string? Notlar { get; set; }
    public string? DosyaUrl { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Birim? Birim { get; set; }
    public Sakin? Sakin { get; set; }
    public Avukat? Avukat { get; set; }
}
