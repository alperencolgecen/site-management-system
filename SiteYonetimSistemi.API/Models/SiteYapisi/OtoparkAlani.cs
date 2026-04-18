using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.SiteYapisi;

public class OtoparkAlani : BaseEntity
{
    public int SiteId { get; set; }
    public int? BlokId { get; set; }
    public string ParkNo { get; set; } = string.Empty;
    public short? Kat { get; set; }
    public string ParkTipi { get; set; } = "acik";
    public bool ElektrikliSarjVar { get; set; } = false;
    public int? AtanmisBirimId { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Blok? Blok { get; set; }
    public Birim? AtanmisBirim { get; set; }
}
