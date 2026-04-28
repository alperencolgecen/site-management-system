using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Models.Rezervasyon;

public class Rezervasyon : BaseEntity
{
    public int SiteId { get; set; }
    public int TesisId { get; set; }
    public int SakinId { get; set; }
    public int? BirimId { get; set; }
    public DateTime RezervasyonTarihi { get; set; }
    public TimeSpan BaslangicSaati { get; set; }
    public TimeSpan BitisSaati { get; set; }
    public short MisafirSayisi { get; set; }
    public string Durum { get; set; } = "onaylandi";
    public bool UcretAlindi { get; set; } = false;
    public int? OdemeId { get; set; }
    public DateTime? IptalTarihi { get; set; }
    public string? IptalSebebi { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Tesis? Tesis { get; set; }
    public Sakin? Sakin { get; set; }
    public Birim? Birim { get; set; }
    public Odeme? Odeme { get; set; }
}
