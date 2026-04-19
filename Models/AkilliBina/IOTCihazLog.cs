using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.AkilliBina;

public class IOTCihazLog : BaseEntityNoSoftDelete
{
    public int CihazId { get; set; }
    public string? IslemTipi { get; set; }
    public string? EskiData { get; set; }
    public string? YeniData { get; set; }
    public DateTime IslemZamani { get; set; } = DateTime.Now;
    public int? KullaniciId { get; set; }

    // Navigation
    public IOTCihaz? Cihaz { get; set; }
    public Kullanici? Kullanici { get; set; }
}
