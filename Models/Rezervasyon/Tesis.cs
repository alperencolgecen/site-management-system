using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Rezervasyon;

public class Tesis : BaseEntity
{
    public int SiteId { get; set; }
    public string TesisAdi { get; set; } = string.Empty;
    public string? TesisTipi { get; set; }
    public int? Kapasite { get; set; }
    public decimal? AlanM2 { get; set; }
    public TimeSpan? GunlukAcilisSaati { get; set; }
    public TimeSpan? GunlukKapanisSaati { get; set; }
    public decimal? GunlukUcret { get; set; }
    public bool RezervasyonGerekliMi { get; set; } = true;
    public short? MinimumYas { get; set; }
    public string? Kurallar { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
}
