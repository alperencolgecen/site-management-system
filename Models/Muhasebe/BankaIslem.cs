using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class BankaIslem : BaseEntityNoSoftDelete
{
    public int BankaHesapId { get; set; }
    public DateTime IslemTarihi { get; set; }
    public string IslemTipi { get; set; } = string.Empty;
    public decimal Tutar { get; set; }
    public string? Aciklama { get; set; }
    public string? ReferansNumarasi { get; set; }
    public string? KarsiHesapIban { get; set; }

    // Navigation
    public BankaHesap? BankaHesap { get; set; }
}
