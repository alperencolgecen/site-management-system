using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class ZiyaretciKayit : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public int? KapiId { get; set; }
    public int? EvSahibiBirimId { get; set; }
    public int? EvSahibiSakinId { get; set; }
    public string ZiyaretciAd { get; set; } = string.Empty;
    public string? ZiyaretciTCKimlik { get; set; }
    public string? ZiyaretciTelefon { get; set; }
    public string? AracPlaka { get; set; }
    public string? ZiyaretAmaci { get; set; }
    public DateTime GirisZamani { get; set; }
    public DateTime? CikisZamani { get; set; }
    public int? GuvenlikPersonelId { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public GirisKapi? Kapi { get; set; }
    public Birim? EvSahibiBirim { get; set; }
    public Sakin? EvSahibiSakin { get; set; }
}
