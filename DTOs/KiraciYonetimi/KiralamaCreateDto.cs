namespace SiteYonetimSistemi.API.DTOs.KiraciYonetimi;

public class KiralamaCreateDto
{
    public int BirimId { get; set; }
    public int SakinId { get; set; }
    public DateTime BaslangicTarihi { get; set; }
    public DateTime BitisTarihi { get; set; }
    public decimal KiraTutari { get; set; }
}
