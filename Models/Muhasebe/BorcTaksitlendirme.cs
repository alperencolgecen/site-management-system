using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class BorcTaksitlendirme : BaseEntityNoSoftDelete
{
    public int SakinId { get; set; }
    public decimal ToplamBorc { get; set; }
    public int TaksitSayisi { get; set; }
    public decimal TaksitTutari { get; set; }
    public DateTime BaslangicTarihi { get; set; }
    public string? Durum { get; set; }

    // Navigation
    public Sakin? Sakin { get; set; }
}
