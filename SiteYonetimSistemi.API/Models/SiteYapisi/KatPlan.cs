using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.SiteYapisi;

public class KatPlan : BaseEntityNoSoftDelete
{
    public int BlokId { get; set; }
    public int? KatNumarasi { get; set; }
    public string? ResimUrl { get; set; }

    // Navigation
    public Blok? Blok { get; set; }
}
