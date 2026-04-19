namespace SiteYonetimSistemi.API.DTOs.Rezervasyon;

public class RezervasyonCreateDto
{
    public int TesisId { get; set; }
    public int SakinId { get; set; }
    public int? BirimId { get; set; }
    public DateTime RezervasyonTarihi { get; set; }
    public TimeSpan BaslangicSaati { get; set; }
    public TimeSpan BitisSaati { get; set; }
    public short KisiSayisi { get; set; }
    public string? Notlar { get; set; }
}
