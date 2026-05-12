using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class HesapPlan : BaseEntityNoSoftDelete
{
    public string HesapKodu { get; set; } = string.Empty;
    public string HesapAdi { get; set; } = string.Empty;
    public string HesapTipi { get; set; } = string.Empty;
    public int? UstHesapId { get; set; }
    public int Seviye { get; set; }
    public bool KontrolHesabiMi { get; set; } = false;
    public string? ParaBirimiKodu { get; set; }

    // Navigation
    public HesapPlan? UstHesap { get; set; }
    public ICollection<HesapPlan> AltHesaplar { get; set; } = new List<HesapPlan>();
}
