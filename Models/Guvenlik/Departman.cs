using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class Departman : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string DepartmanAdi { get; set; } = string.Empty;
    public int? YoneticiId { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Kullanici? Yonetici { get; set; }
    public ICollection<Personel> Personeller { get; set; } = new List<Personel>();
}
