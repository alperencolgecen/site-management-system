using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Sistem;

public class SistemAyar : BaseEntityNoSoftDelete
{
    public int? SiteId { get; set; }
    public string AyarAnahtari { get; set; } = string.Empty;
    public string? AyarDegeri { get; set; }
    public string AyarTipi { get; set; } = "string";
    public string? Aciklama { get; set; }
    public bool HerkeseAcikMi { get; set; } = false;

    // Navigation
    public Site? Site { get; set; }
}
