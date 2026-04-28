using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class AidatTahakkuk : BaseEntity
{
    public int BirimId { get; set; }
    public int SiteId { get; set; }
    public int AidatKategoriId { get; set; }
    public int MaliYilId { get; set; }
    public short DonemAy { get; set; }
    public short DonemYil { get; set; }
    public decimal Tutar { get; set; }
    public string ParaBirimi { get; set; } = "TRY";
    public DateTime? SonOdemeTarihi { get; set; }
    public string Durum { get; set; } = "beklemede";
    public decimal OdenenTutar { get; set; } = 0;
    public int? BorcHesapId { get; set; }
    public int? AlacakHesapId { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Birim? Birim { get; set; }
    public Site? Site { get; set; }
    public AidatKategori? AidatKategori { get; set; }
    public MaliYil? MaliYil { get; set; }
}
