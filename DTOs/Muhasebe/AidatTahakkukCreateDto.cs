namespace SiteYonetimSistemi.API.DTOs.Muhasebe;

public class AidatTahakkukCreateDto
{
    public int BirimId { get; set; }
    public decimal Tutar { get; set; }
    public DateTime TahakkukTarihi { get; set; }
    public DateTime SonOdemeTarihi { get; set; }
}
