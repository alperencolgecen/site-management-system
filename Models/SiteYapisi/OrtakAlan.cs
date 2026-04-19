using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.SiteYapisi;

public class OrtakAlan : BaseEntity
{
    public int SiteId { get; set; }
    public int? BlokId { get; set; }
    public int? EtapId { get; set; }
    public string AlanAdi { get; set; } = string.Empty;
    public string AlanTipi { get; set; } = string.Empty;
    public decimal? AlanM2 { get; set; }
    public short? Kat { get; set; }
    public int? Kapasite { get; set; }
    public int? BakimAraligiGun { get; set; }
    public string? TeknikOzellikler { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Blok? Blok { get; set; }
    public Etap? Etap { get; set; }
}
