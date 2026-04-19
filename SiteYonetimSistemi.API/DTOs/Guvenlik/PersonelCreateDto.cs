namespace SiteYonetimSistemi.API.DTOs.Guvenlik;

public class PersonelCreateDto
{
    public int KullaniciId { get; set; }
    public int SiteId { get; set; }
    public int? DepartmanId { get; set; }
    public string? PersonelNumarasi { get; set; }
    public string? Unvan { get; set; }
    public string? Departman { get; set; }
    public string IstihdamTipi { get; set; } = "tam_zamanli";
    public DateTime IseBaslamaTarihi { get; set; }
    public decimal? Maas { get; set; }
    public string? MaasParaBirimi { get; set; }
    public string? TcKimlikNo { get; set; }
    public string? IBAN { get; set; }
    public string? Notlar { get; set; }
    // Kullanici bilgileri (validation icin)
    public string Ad { get; set; } = string.Empty;
    public string Soyad { get; set; } = string.Empty;
    public string Telefon { get; set; } = string.Empty;
    public string Gorev { get; set; } = string.Empty;
    public string? CalismaSaatleri { get; set; }
}
