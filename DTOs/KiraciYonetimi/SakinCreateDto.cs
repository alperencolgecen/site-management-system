namespace SiteYonetimSistemi.API.DTOs.KiraciYonetimi;

public class SakinCreateDto
{
    public string Ad { get; set; } = string.Empty;
    public string Soyad { get; set; } = string.Empty;
    public string? TcKimlikNo { get; set; }
    public string? Eposta { get; set; }
    public string? Telefon { get; set; }
}
