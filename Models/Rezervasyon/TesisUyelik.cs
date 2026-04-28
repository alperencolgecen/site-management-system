using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Models.Rezervasyon;

public class TesisUyelik : BaseEntityNoSoftDelete
{
    public int SakinId { get; set; }
    public int PaketId { get; set; }
    public DateTime BaslangicTarihi { get; set; }
    public DateTime BitisTarihi { get; set; }
    public int? OdemeId { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Sakin? Sakin { get; set; }
    public UyelikPaket? Paket { get; set; }
    public Odeme? Odeme { get; set; }
}
