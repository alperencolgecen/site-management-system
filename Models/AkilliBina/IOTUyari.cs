using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.AkilliBina;

public class IOTUyari : BaseEntityNoSoftDelete
{
    public int CihazId { get; set; }
    public string UyariTipi { get; set; } = string.Empty;
    public string? UyariDegeri { get; set; }
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.Now;
    public DateTime? CozumZamani { get; set; }
    public int? OtomatikIsEmriId { get; set; }

    // Navigation
    public IOTCihaz? Cihaz { get; set; }
}
