using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.KiraciYonetimi;

public class Kiralama : BaseEntity
{
    public int BirimId { get; set; }
    public int KiraciId { get; set; }
    public int SahipId { get; set; }
    public DateTime SozlesmeBaslangicTarihi { get; set; }
    public DateTime? SozlesmeBitisTarihi { get; set; }
    public decimal Aidat { get; set; }
    public decimal? Depozito { get; set; }
    public string? SozlesmeDosyaUrl { get; set; }
    public string? Notlar { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Birim? Birim { get; set; }
    public Sakin? Kiraci { get; set; }
    public Sakin? Sahip { get; set; }
}
