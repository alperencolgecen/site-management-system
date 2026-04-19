namespace SiteYonetimSistemi.API.DTOs.SiteYapisi;

public class SiteCreateDto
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
}
