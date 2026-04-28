using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.KiraciYonetimi;

public class EvcilHayvan : BaseEntityNoSoftDelete
{
    public int SakinId { get; set; }
    public int BirimId { get; set; }
    public string HayvanAdi { get; set; } = string.Empty;
    public string? Tur { get; set; }
    public string? Cins { get; set; }
    public string? CipNumarasi { get; set; }
    public DateTime? AsiTarihi { get; set; }
    public string? FotoUrl { get; set; }

    // Navigation
    public Sakin? Sakin { get; set; }
    public Birim? Birim { get; set; }
}
