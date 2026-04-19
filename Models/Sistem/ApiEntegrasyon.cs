using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Sistem;

public class ApiEntegrasyon : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string ServisAdi { get; set; } = string.Empty;
    public string? BaseUrl { get; set; }
    public string? ApiKeySifreli { get; set; }
    public string? Yapilandirma { get; set; }
    public bool AktifMi { get; set; } = true;
    public DateTime? SonSyncZamani { get; set; }

    // Navigation
    public Site? Site { get; set; }
}
