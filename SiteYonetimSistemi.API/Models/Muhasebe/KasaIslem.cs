using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class KasaIslem : BaseEntityNoSoftDelete
{
    public int KasaSandikId { get; set; }
    public DateTime IslemTarihi { get; set; }
    public string IslemTipi { get; set; } = string.Empty;
    public decimal Tutar { get; set; }
    public string? Aciklama { get; set; }
    public int? YapanKullaniciId { get; set; }

    // Navigation
    public KasaSandik? KasaSandik { get; set; }
    public Kullanici? YapanKullanici { get; set; }
}
