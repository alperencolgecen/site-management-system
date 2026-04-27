using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Enerji;

public class SayacOkum : BaseEntityNoSoftDelete
{
    public int EnerjiSayacId { get; set; }
    public DateTime OkumaTarihi { get; set; }
    public decimal OkumaDegeri { get; set; }
    public decimal? Tuketim { get; set; }
    public decimal? FaturalananTutar { get; set; }

    // Navigation
    public EnerjiSayac? EnerjiSayac { get; set; }
}
