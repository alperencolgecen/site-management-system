namespace SiteYonetimSistemi.API.DTOs.Muhasebe;

public class AvukatResponseDto
{
    public int Id { get; set; }
    public int SiteId { get; set; }
    public string? BaroNo { get; set; }
    public string? SirketAdi { get; set; }
    public string Ad { get; set; } = string.Empty;
    public string Soyad { get; set; } = string.Empty;
    public string? Telefon { get; set; }
    public string? Eposta { get; set; }
    public string? UzmanlikAlani { get; set; }
    public decimal? SaatlikUcret { get; set; }
    public decimal? VekaletUcreti { get; set; }
    public bool AktifMi { get; set; }
    public DateTime CreatedAt { get; set; }
}
