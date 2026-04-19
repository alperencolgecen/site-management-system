using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Operasyonel;

public class KayipBuluntu : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string EsyaAdi { get; set; } = string.Empty;
    public string? Aciklama { get; set; }
    public DateTime BulunmaTarihi { get; set; }
    public string? BulunmaKonumu { get; set; }
    public int? TalepEdenKullaniciId { get; set; }
    public DateTime? TalepTarihi { get; set; }
    public string? FotoUrl { get; set; }
    public string Durum { get; set; } = "beklemede";

    // Navigation
    public Site? Site { get; set; }
    public Kullanici? TalepEdenKullanici { get; set; }
}
