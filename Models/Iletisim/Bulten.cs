using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Iletisim;

public class Bulten : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public int SayiNo { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string IcerikHtml { get; set; } = string.Empty;
    public DateTime? YayinlanmaTarihi { get; set; }

    // Navigation
    public Site? Site { get; set; }
}
