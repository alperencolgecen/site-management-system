namespace SiteYonetimSistemi.API.DTOs.Muhasebe;

public class OdemeCreateDto
{
    public int SiteId { get; set; }
    public int? BirimId { get; set; }
    public int? SakinId { get; set; }
    public int? TahakkukId { get; set; }
    public int OdemeYontemiId { get; set; }
    public int? BankaHesapId { get; set; }
    public decimal Tutar { get; set; }
    public string ParaBirimi { get; set; } = "TRY";
    public DateTime OdemeTarihi { get; set; }
    public string? ReferansNumarasi { get; set; }
    public string? MakbuzNo { get; set; }
    public string? Notlar { get; set; }
}
