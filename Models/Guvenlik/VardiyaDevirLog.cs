using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class VardiyaDevirLog : BaseEntityNoSoftDelete
{
    public int PersonelId { get; set; }
    public int CikanPersonelId { get; set; }
    public DateTime VardiyaTarihi { get; set; }
    public string? Notlar { get; set; }
    public int? OlaySayisi { get; set; }
    public bool YoniciBilgilendirildiMi { get; set; } = false;

    // Navigation
    public Personel? Personel { get; set; }
    public Personel? CikanPersonel { get; set; }
}
