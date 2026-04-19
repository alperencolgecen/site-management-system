using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.SiteYapisi;

public class Birim : BaseEntity
{
    public int BlokId { get; set; }
    public int SiteId { get; set; }
    public int BirimTipiId { get; set; }
    public string BirimNo { get; set; } = string.Empty;
    public short? Kat { get; set; }
    public decimal? BrutAlanM2 { get; set; }
    public decimal? NetAlanM2 { get; set; }
    public int? OdaSayisi { get; set; }
    public decimal? ArsaPayiOrani { get; set; }
    public decimal? ArsaPayi { get; set; }
    public string? TapuNumarasi { get; set; }
    public string? KadastralParsel { get; set; }
    public string? MeskenDurumu { get; set; }
    public string? Yon { get; set; }
    public string Durum { get; set; } = "dolu";
    public string? Notlar { get; set; }

    // Navigation
    public Blok? Blok { get; set; }
    public Site? Site { get; set; }
    public BirimTipi? BirimTipi { get; set; }
}
