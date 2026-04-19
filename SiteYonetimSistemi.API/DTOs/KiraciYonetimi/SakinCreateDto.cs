namespace SiteYonetimSistemi.API.DTOs.KiraciYonetimi;

public class SakinCreateDto
{
    public int? KullaniciId { get; set; }
    public string Ad { get; set; } = string.Empty;
    public string Soyad { get; set; } = string.Empty;
    public string? TcKimlikNo { get; set; }
    public DateTime? DogumTarihi { get; set; }
    public char? Cinsiyet { get; set; }
    public string? Telefon { get; set; }
    public string? Eposta { get; set; }
    public string? AcilTelefon { get; set; }
    public string Uyruk { get; set; } = "TR";
    public string? FotoUrl { get; set; }
    public string? Notlar { get; set; }
}
