using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class BankaHesap : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string HesapAdi { get; set; } = string.Empty;
    public string BankaAdi { get; set; } = string.Empty;
    public string IBAN { get; set; } = string.Empty;
    public string HesapTipi { get; set; } = "vadesiz";
    public string ParaBirimiKodu { get; set; } = "TRY";
    public decimal MevcutBakiye { get; set; } = 0;
    public DateTime? SonMutabakatTarihi { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
}
