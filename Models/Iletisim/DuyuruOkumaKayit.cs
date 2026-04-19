using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Iletisim;

public class DuyuruOkumaKayit
{
    public int DuyuruId { get; set; }
    public int KullaniciId { get; set; }
    public DateTime OkumaZamani { get; set; } = DateTime.Now;

    // Navigation
    public Duyuru? Duyuru { get; set; }
    public Kullanici? Kullanici { get; set; }
}
