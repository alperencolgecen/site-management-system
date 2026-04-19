using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class YoklamaKayit : BaseEntityNoSoftDelete
{
    public int PersonelId { get; set; }
    public int? VardiyaId { get; set; }
    public DateTime KayitZamani { get; set; }
    public string YonTipi { get; set; } = "giris";

    // Navigation
    public Personel? Personel { get; set; }
    public Vardiya? Vardiya { get; set; }
}
