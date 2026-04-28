using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Operasyonel;

public class KargoTeslimat : BaseEntityNoSoftDelete
{
    public int BirimId { get; set; }
    public string? KargoSirketi { get; set; }
    public string? TakipNumarasi { get; set; }
    public string? AliciAd { get; set; }
    public int? AlanPersonelId { get; set; }
    public DateTime AlinmaTarihi { get; set; }
    public string? DepolamaKonumu { get; set; }
    public bool BildirimGonderildiMi { get; set; } = false;
    public DateTime? SakineTeslimTarihi { get; set; }
    public string Durum { get; set; } = "alindi";

    // Navigation
    public Birim? Birim { get; set; }
}
