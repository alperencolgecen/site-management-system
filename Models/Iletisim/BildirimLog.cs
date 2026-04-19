using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Iletisim;

public class BildirimLog : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public int? SablonId { get; set; }
    public string Kanal { get; set; } = string.Empty;
    public int? AliciKullaniciId { get; set; }
    public int? AliciSakinId { get; set; }
    public string? AliciAdres { get; set; }
    public string? Konu { get; set; }
    public string? Govde { get; set; }
    public string Durum { get; set; } = "beklemede";
    public DateTime? GonderilmeZamani { get; set; }
    public string? BasarisizlikSebebi { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public BildirimSablon? Sablon { get; set; }
    public Kullanici? AliciKullanici { get; set; }
}
