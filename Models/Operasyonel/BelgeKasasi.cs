using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Operasyonel;

public class BelgeKasasi : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string? BelgeTipi { get; set; }
    public string? IlgiliTablo { get; set; }
    public int? IlgiliId { get; set; }
    public string DosyaUrl { get; set; } = string.Empty;
    public long? DosyaBoyutuByte { get; set; }
    public string? MimeType { get; set; }
    public int YukleyenKullaniciId { get; set; }
    public DateTime YuklenmeTarihi { get; set; } = DateTime.Now;
    public DateTime? SonGecerlilikTarihi { get; set; }
    public string? YayinlayanKurum { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Kullanici? YukleyenKullanici { get; set; }
}
