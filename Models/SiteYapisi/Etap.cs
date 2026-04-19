using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.SiteYapisi;

public class Etap : BaseEntity
{
    public int SiteId { get; set; }
    public string EtapAdi { get; set; } = string.Empty;
    public short EtapNo { get; set; }
    public DateTime? TeslimTarihi { get; set; }
    public int? ToplamBlokSayisi { get; set; }
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public ICollection<Blok> Bloklar { get; set; } = new List<Blok>();
}
