using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class FaturaOdeme : BaseEntityNoSoftDelete
{
    public int FaturaId { get; set; }
    public int? BankaHesapId { get; set; }
    public int? KasaSandikId { get; set; }
    public decimal OdemeTutari { get; set; }
    public DateTime OdemeTarihi { get; set; }
    public string? ReferansNumarasi { get; set; }
    public int? KaydedenKullaniciId { get; set; }

    // Navigation
    public Fatura? Fatura { get; set; }
    public BankaHesap? BankaHesap { get; set; }
    public KasaSandik? KasaSandik { get; set; }
}
