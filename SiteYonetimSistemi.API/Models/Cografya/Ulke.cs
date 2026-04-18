using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Cografya;

public class Ulke : BaseEntityNoSoftDelete
{
    public string Kod { get; set; } = string.Empty;
    public string UlkeAdi { get; set; } = string.Empty;
    public string? TelefonKodu { get; set; }

    // Navigation
    public ICollection<Sehir> Sehirler { get; set; } = new List<Sehir>();
}
