using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Cografya;

public class Ilce : BaseEntityNoSoftDelete
{
    public int SehirId { get; set; }
    public string IlceAdi { get; set; } = string.Empty;

    // Navigation
    public Sehir? Sehir { get; set; }
    public ICollection<Mahalle> Mahalleler { get; set; } = new List<Mahalle>();
}
