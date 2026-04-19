namespace SiteYonetimSistemi.API.DTOs.Muhasebe;

public class AidatResponseDto
{
    public int Id { get; set; }
    public int SiteId { get; set; }
    public int? BirimId { get; set; }
    public decimal Tutar { get; set; }
    public DateTime TahakkukTarihi { get; set; }
    public DateTime SonOdemeTarihi { get; set; }
    public string? Aciklama { get; set; }
    public bool OdendiMi { get; set; }
    public DateTime CreatedAt { get; set; }
}
