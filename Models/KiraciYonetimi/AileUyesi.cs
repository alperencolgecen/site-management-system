using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.KiraciYonetimi;

public class AileUyesi : BaseEntityNoSoftDelete
{
    public int SakinId { get; set; }
    public string Ad { get; set; } = string.Empty;
    public string Soyad { get; set; } = string.Empty;
    public string Yakinlik { get; set; } = string.Empty;
    public string? TCKimlikNo { get; set; }
    public DateTime? DogumTarihi { get; set; }
    public string? Telefon { get; set; }

    // Navigation
    public Sakin? Sakin { get; set; }
}
