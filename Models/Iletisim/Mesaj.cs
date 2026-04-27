using SiteYonetimSistemi.API.Models.Base;
using SiteYonetimSistemi.API.Models.KullaniciYetki;
using SiteYonetimSistemi.API.Models.SiteYapisi;

namespace SiteYonetimSistemi.API.Models.Iletisim;

public class Mesaj : BaseEntityNoSoftDelete
{
    public int GonderenId { get; set; }
    public int? AliciId { get; set; }
    public int? BirimId { get; set; }
    public string? Konu { get; set; }
    public string MesajGovde { get; set; } = string.Empty;
    public int? UstMesajId { get; set; }
    public bool OkunduMu { get; set; } = false;
    public DateTime GonderimZamani { get; set; } = DateTime.Now;

    // Navigation
    public Kullanici? Gonderen { get; set; }
    public Kullanici? Alici { get; set; }
    public Birim? Birim { get; set; }
    public Mesaj? UstMesaj { get; set; }
}
