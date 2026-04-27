using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Operasyonel;

public class Olay : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public int BildirenKullaniciId { get; set; }
    public string? OlayTipi { get; set; }
    public DateTime GerceklesmeZamani { get; set; }
    public string? Aciklama { get; set; }
    public bool PolisBildirildiMi { get; set; } = false;
    public string Durum { get; set; } = "acik";

    // Navigation
    public Site? Site { get; set; }
    public Kullanici? BildirenKullanici { get; set; }
}
