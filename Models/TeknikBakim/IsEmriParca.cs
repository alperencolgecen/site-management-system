using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class IsEmriParca : BaseEntityNoSoftDelete
{
    public int IsEmriId { get; set; }
    public string ParcaAdi { get; set; } = string.Empty;
    public decimal Miktar { get; set; }
    public decimal BirimFiyat { get; set; }

    // Navigation
    public IsEmri? IsEmri { get; set; }
}
