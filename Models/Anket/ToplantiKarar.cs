using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.Anket;

public class ToplantiKarar : BaseEntityNoSoftDelete
{
    public int ToplantiId { get; set; }
    public string? KararNo { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string? Aciklama { get; set; }
    public int? OyVerenler { get; set; }
    public int? KarsiOyVerenler { get; set; }
    public int? CekimserOyVerenler { get; set; }
    public bool KabulEdildiMi { get; set; } = false;

    // Navigation
    public GenelToplanti? Toplanti { get; set; }
}
