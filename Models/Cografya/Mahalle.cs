using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Cografya;

public class Mahalle : BaseEntityNoSoftDelete
{
    public int IlceId { get; set; }
    public string MahalleAdi { get; set; } = string.Empty;
    public string? PostaKodu { get; set; }

    // Navigation
    public Ilce? Ilce { get; set; }
}
