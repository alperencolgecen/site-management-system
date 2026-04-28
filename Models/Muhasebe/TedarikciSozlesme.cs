using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class TedarikciSozlesme : BaseEntityNoSoftDelete
{
    public int TedarikciId { get; set; }
    public int SiteId { get; set; }
    public string? SozlesmeTipi { get; set; }
    public decimal? AylikUcret { get; set; }
    public string? SozlesmeDosyaUrl { get; set; }
    public DateTime BaslangicTarihi { get; set; }
    public DateTime? BitisTarihi { get; set; }
    public DateTime? YenilemeTarihi { get; set; }

    // Navigation
    public Tedarikci? Tedarikci { get; set; }
    public Site? Site { get; set; }
}
