using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Anket;

public class AnketSoru : BaseEntityNoSoftDelete
{
    public int AnketId { get; set; }
    public string SoruMetni { get; set; } = string.Empty;
    public string SoruTipi { get; set; } = string.Empty;
    public string? Secenekler { get; set; }
    public short SiraNo { get; set; }
    public bool ZorunluMu { get; set; } = false;

    // Navigation
    public AnketModel? Anket { get; set; }
}
