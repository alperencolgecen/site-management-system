using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class Tedarikci : BaseEntity
{
    public int SiteId { get; set; }
    public string SirketAdi { get; set; } = string.Empty;
    public string? VergiNumarasi { get; set; }
    public string? YetkiliKisi { get; set; }
    public string? Telefon { get; set; }
    public string? Eposta { get; set; }
    public string? Adres { get; set; }
    public string? IBAN { get; set; }
    public string? Kategori { get; set; }
    public DateTime? SozlesmeBaslangicTarihi { get; set; }
    public DateTime? SozlesmeBitisTarihi { get; set; }
    public decimal? PerformansPuani { get; set; }
    public decimal MevcutBakiye { get; set; } = 0;
    public string? SigortaPoliceUrl { get; set; }
    public short? Degerlendirme { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
}
