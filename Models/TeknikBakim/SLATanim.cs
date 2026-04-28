using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.TeknikBakim;

public class SLATanim : BaseEntityNoSoftDelete
{
    public string Kategori { get; set; } = string.Empty;
    public int Oncelik { get; set; }
    public int HedefYanitSuresiDakika { get; set; }
    public int HedefCozumSuresiDakika { get; set; }
    public bool AktifMi { get; set; } = true;
}
