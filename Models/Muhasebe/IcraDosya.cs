using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class IcraDosya : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public int BirimId { get; set; }
    public int SakinId { get; set; }
    public int? AvukatId { get; set; }
    public string? DavaNo { get; set; }
    public string? MahkemeAdi { get; set; }
    public DateTime? AcilmaTarihi { get; set; }
    public decimal BorcTutari { get; set; }
    public decimal FaizTutari { get; set; }
    public decimal ToplamTalep { get; set; }
    public string Durum { get; set; } = "aktif";
    public DateTime? KapanmaTarihi { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Birim? Birim { get; set; }
    public Sakin? Sakin { get; set; }
    public Avukat? Avukat { get; set; }
}
