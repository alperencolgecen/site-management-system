using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.SiteYapisi;
using SiteYonetimSistemi.API.Models.KullaniciYetki;

namespace SiteYonetimSistemi.API.Models.Guvenlik;

public class DevriyeLog : BaseEntityNoSoftDelete
{
    public int SiteId { get; set; }
    public int? RotaId { get; set; }
    public int PersonelId { get; set; }
    public DateTime BaslangicZamani { get; set; }
    public DateTime? BitisZamani { get; set; }
    public string Durum { get; set; } = "devam_ediyor";
    public string? Notlar { get; set; }

    // Navigation
    public Site? Site { get; set; }
    public DevriyeRota? Rota { get; set; }
    public Kullanici? Personel { get; set; }
}
