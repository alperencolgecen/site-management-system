using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Operasyonel;

public class AnahtarLog : BaseEntityNoSoftDelete
{
    public int BirimId { get; set; }
    public string? AnahtarTipi { get; set; }
    public string? TeslimEden { get; set; }
    public int? TeslimAlanPersonelId { get; set; }
    public DateTime AlinmaZamani { get; set; }
    public DateTime? IadeZamani { get; set; }
    public string? Amac { get; set; }

    // Navigation
    public Birim? Birim { get; set; }
}
