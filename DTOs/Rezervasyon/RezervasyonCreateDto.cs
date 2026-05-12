namespace SiteYonetimSistemi.API.DTOs.Rezervasyon;

public class RezervasyonCreateDto
{
    public int TesisId { get; set; }
    public int SakinId { get; set; }
    public DateTime RezervasyonTarihi { get; set; }
    public TimeSpan BaslangicSaati { get; set; }
    public TimeSpan BitisSaati { get; set; }
    public int KisiSayisi { get; set; }
}
