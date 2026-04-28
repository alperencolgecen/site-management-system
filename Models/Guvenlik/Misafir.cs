using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class Misafir : BaseEntityNoSoftDelete
{
    public int SakinId { get; set; }
    public string MisafirAd { get; set; } = string.Empty;
    public string? MisafirTCKimlik { get; set; }
    public DateTime? PlanlananGiris { get; set; }
    public DateTime? GercekGiris { get; set; }
    public DateTime? CikisZamani { get; set; }
    public string? AracPlaka { get; set; }

    // Navigation
    public Sakin? Sakin { get; set; }
}
