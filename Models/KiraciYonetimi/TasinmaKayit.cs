using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.KiraciYonetimi;

public class TasinmaKayit : BaseEntityNoSoftDelete
{
    public int BirimId { get; set; }
    public int SakinId { get; set; }
    public string OlayTipi { get; set; } = string.Empty;
    public DateTime OlayTarihi { get; set; }
    public string? Sebep { get; set; }
    public int? KaydedenKullaniciId { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Birim? Birim { get; set; }
    public Sakin? Sakin { get; set; }
}
