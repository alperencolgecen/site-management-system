using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Models.Operasyonel;

public class EtkinlikKatilimci
{
    public int EtkinlikId { get; set; }
    public int SakinId { get; set; }
    public DateTime KayitTarihi { get; set; } = DateTime.Now;

    // Navigation
    public SosyalEtkinlik? Etkinlik { get; set; }
    public Sakin? Sakin { get; set; }
}
