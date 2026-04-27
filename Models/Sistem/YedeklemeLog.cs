using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Sistem;

public class YedeklemeLog : BaseEntityNoSoftDelete
{
    public string YedekAdi { get; set; } = string.Empty;
    public long? YedekBoyutuByte { get; set; }
    public DateTime BaslangicZamani { get; set; }
    public DateTime? BitisZamani { get; set; }
    public string Durum { get; set; } = "tamamlandi";
    public string? DepolamaSaglayici { get; set; }
}
