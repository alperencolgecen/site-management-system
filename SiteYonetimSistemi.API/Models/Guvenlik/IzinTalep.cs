using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class IzinTalep : BaseEntityNoSoftDelete
{
    public int PersonelId { get; set; }
    public string IzinTipi { get; set; } = string.Empty;
    public DateTime BaslangicTarihi { get; set; }
    public DateTime BitisTarihi { get; set; }
    public string Durum { get; set; } = "beklemede";
    public int? OnaylayanKullaniciId { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Personel? Personel { get; set; }
    public Kullanici? OnaylayanKullanici { get; set; }
}
