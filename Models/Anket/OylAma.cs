using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Anket;

public class Oylama : BaseEntityNoSoftDelete
{
    public int OylamamId { get; set; }
    public int SecenekId { get; set; }
    public int? KullaniciId { get; set; }
    public int BirimId { get; set; }
    public DateTime OyZamani { get; set; } = DateTime.Now;

    // Navigation
    public OylamaSistem? OylamaSistem { get; set; }
    public OylamaSecenek? Secenek { get; set; }
    public Kullanici? Kullanici { get; set; }
    public Birim? Birim { get; set; }
}
