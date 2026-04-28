using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class GecikmeFaizTahakkuk : BaseEntityNoSoftDelete
{
    public int TahakkukId { get; set; }
    public int KuralId { get; set; }
    public DateTime HesaplamaTarihi { get; set; }
    public int GecikmeGunSayisi { get; set; }
    public decimal AnaTutar { get; set; }
    public decimal GecikmeFaizTutari { get; set; }
    public bool AffedildiMi { get; set; } = false;
    public int? AffedenKullaniciId { get; set; }

    // Navigation
    public AidatTahakkuk? Tahakkuk { get; set; }
    public GecikmeFaizKural? Kural { get; set; }
    public Kullanici? AffedenKullanici { get; set; }
}
