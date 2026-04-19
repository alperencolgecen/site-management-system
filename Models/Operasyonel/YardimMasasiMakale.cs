using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Operasyonel;

public class YardimMasasiMakale : BaseEntityNoSoftDelete
{
    public int? SiteId { get; set; }
    public string? Kategori { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string IcerikHtml { get; set; } = string.Empty;
    public int GoruntulenmeSayisi { get; set; } = 0;
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.Now;

    // Navigation
    public Site? Site { get; set; }
}
