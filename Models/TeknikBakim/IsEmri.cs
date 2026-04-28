using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.Muhasebe;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class IsEmri : BaseEntityNoSoftDelete
{
    public int? TalepId { get; set; }
    public int? AtananPersonelId { get; set; }
    public int? TedarikciId { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public DateTime? PlanlananBaslangic { get; set; }
    public DateTime? PlanlananBitis { get; set; }
    public DateTime? GerceklesenBitis { get; set; }
    public decimal? TahminiMaliyet { get; set; }
    public decimal? GerceklesenMaliyet { get; set; }
    public string Durum { get; set; } = "acik";
    public int? UstIsEmriId { get; set; }

    // Navigation
    public BakimTalep? Talep { get; set; }
    public Tedarikci? Tedarikci { get; set; }
    public IsEmri? UstIsEmri { get; set; }
    public ICollection<IsEmri> AltIsEmirleri { get; set; } = new List<IsEmri>();
    public ICollection<IsEmriParca> Parcalar { get; set; } = new List<IsEmriParca>();
}
