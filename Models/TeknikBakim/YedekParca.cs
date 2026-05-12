using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class YedekParca : BaseEntity
{
    public int SiteId { get; set; }
    public int? KategoriId { get; set; }
    public string ParcaAdi { get; set; } = string.Empty;
    public string? SKU { get; set; }
    public string OlcuBirimi { get; set; } = "adet";
    public decimal EldekiMiktar { get; set; } = 0;
    public decimal MinimumStok { get; set; } = 0;
    public decimal? BirimFiyat { get; set; }
    public string? Konum { get; set; }
    public int? TedarikciId { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public YedekParcaKategori? Kategori { get; set; }
    public Tedarikci? Tedarikci { get; set; }
}
