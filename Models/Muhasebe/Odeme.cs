using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KiraciYonetimi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class Odeme : BaseEntity
{
    public int SiteId { get; set; }
    public int? BirimId { get; set; }
    public int? SakinId { get; set; }
    public int? TahakkukId { get; set; }
    public int OdemeYontemiId { get; set; }
    public int? BankaHesapId { get; set; }
    public int? KasaSandikId { get; set; }
    public decimal Tutar { get; set; }
    public string ParaBirimi { get; set; } = "TRY";
    public DateTime OdemeTarihi { get; set; }
    public string? ReferansNumarasi { get; set; }
    public string? MakbuzNo { get; set; }
    public string? MakbuzDosyaUrl { get; set; }
    public int? KaydedenKullaniciId { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Birim? Birim { get; set; }
    public Sakin? Sakin { get; set; }
    public AidatTahakkuk? Tahakkuk { get; set; }
    public OdemeYontemi? OdemeYontemi { get; set; }
    public BankaHesap? BankaHesap { get; set; }
    public KasaSandik? KasaSandik { get; set; }
}
