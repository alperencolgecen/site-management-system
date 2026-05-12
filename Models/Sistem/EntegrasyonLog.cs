using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Sistem;

public class EntegrasyonLog : BaseEntityNoSoftDelete
{
    public int? ApiAnahtarId { get; set; }
    public string EntegrasyonAd { get; set; } = string.Empty;
    public string? IstekPayload { get; set; }
    public string? CevapPayload { get; set; }
    public int? StatusCode { get; set; }
    public DateTime IslemZamani { get; set; } = DateTime.Now;

    // Navigation
    public ApiAnahtar? ApiAnahtar { get; set; }
}
