using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Anket;

public class OylamaSecenek : BaseEntityNoSoftDelete
{
    public int OylamamId { get; set; }
    public string SecenekMetni { get; set; } = string.Empty;
    public int GosterimSira { get; set; }

    // Navigation
    public OylamaSistem? Oylama { get; set; }
}
