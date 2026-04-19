using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.KullaniciYetki;

public class KullaniciRiza : BaseEntityNoSoftDelete
{
    public int KullaniciId { get; set; }
    public string RizaTipi { get; set; } = string.Empty;
    public bool VerildiMi { get; set; }
    public string? IPAdresi { get; set; }
    public DateTime RizaTarihi { get; set; } = DateTime.Now;
    public string? VersiyonNo { get; set; }

    // Navigation
    public Kullanici? Kullanici { get; set; }
}
