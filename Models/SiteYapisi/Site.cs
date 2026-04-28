using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Cografya;

namespace SiteYonetimSistemi.API.Models.SiteYapisi;

public class Site : BaseEntity
{
    public string SiteAdi { get; set; } = string.Empty;
    public string? TuzelAd { get; set; }
    public string? VergiNumarasi { get; set; }
    public int? MahalleId { get; set; }
    public string? AdresSatiri { get; set; }
    public decimal KoordinatEnlem { get; set; }
    public decimal KoordinatBoylam { get; set; }
    public int ToplamBirimSayisi { get; set; }
    public DateTime? KurulusTarihi { get; set; }
    public string? YonetimTipi { get; set; }
    public string? LogoUrl { get; set; }
    public short? InsaatYili { get; set; }
    public decimal? ToplamArsaAlani { get; set; }

    // Navigation
    public Mahalle? Mahalle { get; set; }
    public ICollection<Etap> Etaplar { get; set; } = new List<Etap>();
    public ICollection<Blok> Bloklar { get; set; } = new List<Blok>();
    public ICollection<Birim> Birimler { get; set; } = new List<Birim>();
    public ICollection<OrtakAlan> OrtakAlanlar { get; set; } = new List<OrtakAlan>();
}
