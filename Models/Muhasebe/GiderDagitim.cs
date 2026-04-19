using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Muhasebe;

public class GiderDagitim : BaseEntityNoSoftDelete
{
    public int GiderId { get; set; }
    public int BirimId { get; set; }
    public decimal DagitimOrani { get; set; }
    public decimal DagitimTutari { get; set; }

    // Navigation
    public Gider? Gider { get; set; }
    public Birim? Birim { get; set; }
}
