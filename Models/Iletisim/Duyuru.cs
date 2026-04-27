using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Iletisim;

public class Duyuru : BaseEntity
{
    public int SiteId { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string Icerik { get; set; } = string.Empty;
    public string? Kategori { get; set; }
    public string? DuyuruTipi { get; set; }
    public string Oncelik { get; set; } = "normal";
    public string HedefKitle { get; set; } = "tumu";
    public int YayinlayanKullaniciId { get; set; }
    public DateTime? YayinTarihi { get; set; }
    public DateTime? SonGecerlilikTarihi { get; set; }
    public string? EkDosyaUrl { get; set; }
    public bool SabitlendiMi { get; set; } = false;

    // Navigation
    public Site? Site { get; set; }
    public Kullanici? YayinlayanKullanici { get; set; }
}
