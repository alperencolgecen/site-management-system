using SiteYonetimSistemi.API.Models.Base;

namespace SiteYonetimSistemi.API.Models.KullaniciYetki;

public class VeriSaklamaPolitika : BaseEntityNoSoftDelete
{
    public string TabloAdi { get; set; } = string.Empty;
    public int SaklamaSuresiAy { get; set; }
    public string EylemTipi { get; set; } = string.Empty;
}
