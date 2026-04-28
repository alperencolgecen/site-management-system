using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.SiteYapisi;

public class Depo : BaseEntity
{
    public int SiteId { get; set; }
    public int? BlokId { get; set; }
    public string DepoNo { get; set; } = string.Empty;
    public short? Kat { get; set; }
    public decimal? AlanM2 { get; set; }
    public int? AtanmisBirimId { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Blok? Blok { get; set; }
    public Birim? AtanmisBirim { get; set; }
}
