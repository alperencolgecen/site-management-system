namespace SiteYonetimSistemi.API.DTOs.Muhasebe;

public class AidatCreateDto
{
    public int SiteId { get; set; }
    public int? BirimId { get; set; }
    public decimal Tutar { get; set; }
    public DateTime TahakkukTarihi { get; set; }
    public DateTime SonOdemeTarihi { get; set; }
    public string? Aciklama { get; set; }
}
