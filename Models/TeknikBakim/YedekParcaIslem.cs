using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class YedekParcaIslem : BaseEntityNoSoftDelete
{
    public int ParcaId { get; set; }
    public int? TalepId { get; set; }
    public string IslemTipi { get; set; } = string.Empty;
    public decimal Miktar { get; set; }
    public decimal? BirimFiyat { get; set; }
    public DateTime IslemTarihi { get; set; }
    public int? YapanKullaniciId { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public YedekParca? Parca { get; set; }
    public BakimTalep? Talep { get; set; }
    public Kullanici? YapanKullanici { get; set; }
}
