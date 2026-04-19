using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class HukukiTakip : BaseEntityNoSoftDelete
{
    public int BirimId { get; set; }
    public int SakinId { get; set; }
    public decimal ToplamBorc { get; set; }
    public int? AvukatId { get; set; }
    public string? DavaDosyaNo { get; set; }
    public string Durum { get; set; } = "HukukiÖncesi";
    public string? Notlar { get; set; }

    // Navigation
    public Birim? Birim { get; set; }
    public Sakin? Sakin { get; set; }
    public Avukat? Avukat { get; set; }
}
