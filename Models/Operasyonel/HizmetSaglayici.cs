using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Operasyonel;

public class HizmetSaglayici : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string SaglayiciAdi { get; set; } = string.Empty;
    public string? Kategori { get; set; }
    public string? IletisimTelefonu { get; set; }
    public string? WebSitesi { get; set; }
    public string? SakinlerIcinIndirimKodu { get; set; }

    // Navigation
    public Site? Site { get; set; }
}
