using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class Vardiya : BaseEntityNoSoftDelete
{
    public int DepartmanId { get; set; }
    public string? VardiyaTipi { get; set; }
    public string? VardiyaSaatleri { get; set; }
    public TimeSpan? BaslangicSaati { get; set; }
    public TimeSpan? BitisSaati { get; set; }

    // Navigation
    public Departman? Departman { get; set; }
}
