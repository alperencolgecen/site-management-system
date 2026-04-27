using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.KiraciYonetimi;

public class Arac : BaseEntity
{
    public int SakinId { get; set; }
    public int? BirimId { get; set; }
    public string Plaka { get; set; } = string.Empty;
    public string? Marka { get; set; }
    public string? Model { get; set; }
    public short? Yil { get; set; }
    public string? Renk { get; set; }
    public string AracTipi { get; set; } = "araba";
    public string? RfidEtiket { get; set; }
    public string? HgsEtiket { get; set; }
    public int? AtanmisParkId { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Sakin? Sakin { get; set; }
    public Birim? Birim { get; set; }
    public OtoparkAlani? AtanmisPark { get; set; }
}
