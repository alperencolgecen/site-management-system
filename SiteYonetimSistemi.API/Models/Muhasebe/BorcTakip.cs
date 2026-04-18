using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class BorcTakip : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public int BirimId { get; set; }
    public int SakinId { get; set; }
    public string? TakipTipi { get; set; }
    public DateTime TakipTarihi { get; set; }
    public string? Sonuc { get; set; }
    public string? SonrakiIslem { get; set; }
    public DateTime? SonrakiIslemTarihi { get; set; }
    public int? AtananKullaniciId { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Birim? Birim { get; set; }
    public Sakin? Sakin { get; set; }
    public Kullanici? AtananKullanici { get; set; }
}
