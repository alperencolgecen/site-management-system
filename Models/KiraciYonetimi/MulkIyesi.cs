using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.KiraciYonetimi;

public class MulkIyesi : BaseEntityNoSoftDelete
{
    public int BirimId { get; set; }
    public int SakinId { get; set; }
    public decimal MulkiyetPayi { get; set; } = 1.0m;
    public DateTime? TapuTarihi { get; set; }
    public string? TapuNumarasi { get; set; }
    public bool AnaSahibiMi { get; set; } = false;
    public string? KimdenAlindi { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Birim? Birim { get; set; }
    public Sakin? Sakin { get; set; }
}
