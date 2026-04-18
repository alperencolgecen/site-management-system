using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class SarfMalzemeIslem : BaseEntityNoSoftDelete
{
    public int MalzemeId { get; set; }
    public string IslemTipi { get; set; } = string.Empty;
    public decimal Miktar { get; set; }
    public decimal? BirimFiyat { get; set; }
    public int? ReferansIsEmriId { get; set; }
    public int? YapanKullaniciId { get; set; }
    public DateTime IslemTarihi { get; set; }

    // Navigation
    public SarfMalzeme? Malzeme { get; set; }
    public IsEmri? ReferansIsEmri { get; set; }
    public Kullanici? YapanKullanici { get; set; }
}
