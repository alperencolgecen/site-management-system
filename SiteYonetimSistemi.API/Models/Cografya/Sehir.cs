using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Cografya;

public class Sehir : BaseEntityNoSoftDelete
{
    public int UlkeId { get; set; }
    public string SehirAdi { get; set; } = string.Empty;
    public string PlakaKodu { get; set; } = string.Empty;

    // Navigation
    public Ulke? Ulke { get; set; }
    public ICollection<Ilce> Ilceler { get; set; } = new List<Ilce>();
}
