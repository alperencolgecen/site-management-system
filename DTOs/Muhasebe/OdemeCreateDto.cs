namespace SiteYonetimSistemi.API.DTOs.Muhasebe;

public class OdemeCreateDto
{
    public int TahakkukId { get; set; }
    public decimal Tutar { get; set; }
    public DateTime OdemeTarihi { get; set; }
    public string OdemeYontemi { get; set; } = string.Empty;
}
