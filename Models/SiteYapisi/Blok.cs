using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.SiteYapisi;

public class Blok : BaseEntity
{
    public int SiteId { get; set; }
    public int? EtapId { get; set; }
    public string BlokKodu { get; set; } = string.Empty;
    public string BlokAdi { get; set; } = string.Empty;
    public short KatSayisi { get; set; }
    public short ZeminAltKat { get; set; } = 0;
    public short AsansorSayisi { get; set; }
    public short? InsaatYili { get; set; }
    public bool OtoparkiVar { get; set; } = false;
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public Etap? Etap { get; set; }
    public ICollection<Birim> Birimler { get; set; } = new List<Birim>();
    public ICollection<KatPlan> KatPlanlari { get; set; } = new List<KatPlan>();
}
