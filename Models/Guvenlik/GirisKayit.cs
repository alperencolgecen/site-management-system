using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class GirisKayit : BaseEntityNoSoftDelete
{
    public int? KartId { get; set; }
    public int? AracId { get; set; }
    public int? KapiId { get; set; }
    public string? GirisNoktasi { get; set; }
    public string? Yon { get; set; }
    public string? FotoUrl { get; set; }
    public DateTime OlayZamani { get; set; }

    // Navigation
    public ErisimKarti? Kart { get; set; }
    public Arac? Arac { get; set; }
    public GirisKapi? Kapi { get; set; }
}
