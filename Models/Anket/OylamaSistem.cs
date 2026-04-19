using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Anket;

public class OylamaSistem : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public DateTime? BaslangicTarihi { get; set; }
    public DateTime? BitisTarihi { get; set; }
    public bool AnonimMi { get; set; } = false;
    public string? HedefKitle { get; set; }
    public string Durum { get; set; } = "taslak";
    public decimal? KatilimOrani { get; set; }
    public int OlusturanKullaniciId { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Kullanici? OlusturanKullanici { get; set; }
    public ICollection<OylamaSecenek> Secenekler { get; set; } = new List<OylamaSecenek>();
}
