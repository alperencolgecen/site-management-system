using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Rezervasyon;

public class UyelikPaket : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public string PaketAdi { get; set; } = string.Empty;
    public short SureAy { get; set; }
    public decimal Fiyat { get; set; }
    public string? Tesisler { get; set; }
    public short ZiyaretciSayisi { get; set; }
    public bool AktifMi { get; set; } = true;

    // Navigation
    public Site? Site { get; set; }
}
