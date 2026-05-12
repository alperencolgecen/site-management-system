using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Enerji;

public class EnerjiSayac : BaseEntityNoSoftDelete
{
    public int? BirimId { get; set; }
    public int? OrtakAlanId { get; set; }
    public string SayacTipi { get; set; } = string.Empty;
    public string SayacSeriNo { get; set; } = string.Empty;
    public DateTime? SonOkumaTarihi { get; set; }
    public decimal? SonOkumaDegeri { get; set; }

    // Navigation
    public Birim? Birim { get; set; }
    public OrtakAlan? OrtakAlan { get; set; }
    public ICollection<SayacOkum> Okumalar { get; set; } = new List<SayacOkum>();
}
