namespace SiteYonetimSistemi.API.DTOs.Muhasebe;

public class AidatTahakkukCreateDto
{
    public int BirimId { get; set; }
    public int SiteId { get; set; }
    public int AidatKategoriId { get; set; }
    public int MaliYilId { get; set; }
    public short DonemAy { get; set; }
    public short DonemYil { get; set; }
    public decimal Tutar { get; set; }
    public string ParaBirimi { get; set; } = "TRY";
    public DateTime TahakkukTarihi { get; set; }
    public DateTime? SonOdemeTarihi { get; set; }
    public string? Notlar { get; set; }
}
