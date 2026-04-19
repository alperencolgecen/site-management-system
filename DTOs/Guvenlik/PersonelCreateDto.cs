namespace SiteYonetimSistemi.API.DTOs.Guvenlik;

public class PersonelCreateDto
{
    public string Ad { get; set; } = string.Empty;
    public string Soyad { get; set; } = string.Empty;
    public string TcKimlikNo { get; set; } = string.Empty;
    public string? Telefon { get; set; }
    public string? Gorev { get; set; }
    public string? CalismaSaatleri { get; set; }
    public DateTime IseBaslamaTarihi { get; set; }
}
