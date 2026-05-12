using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class PlakaTanimaOlay : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public int KapiId { get; set; }
    public string Plaka { get; set; } = string.Empty;
    public int? AracId { get; set; }
    public string OlayTipi { get; set; } = "giris";
    public decimal? GuvenSkoru { get; set; }
    public string? ResimUrl { get; set; }
    public DateTime OlayZamani { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public GirisKapi? Kapi { get; set; }
    public Arac? Arac { get; set; }
}
