namespace SiteYonetimSistemi.API.DTOs.Muhasebe;

public class AidatUpdateDto
{
    public int Id { get; set; }
    public decimal Tutar { get; set; }
    public DateTime SonOdemeTarihi { get; set; }
    public string? Aciklama { get; set; }
    public bool OdendiMi { get; set; }
}
